import { USER_RIGHTS } from './../enums/USER_RIGHTS.enum';
import { IPowerClient } from './../models/ipower-client.interface';
import { RightsByClient } from './../models/rights-by-client.interface';
import { RtaUser } from './../models/rta-user.interface';
import { environment } from 'src/environments/environment';
import { ApiService } from './api.service';
import { PwcUser } from './../models/pwc-user-interface';
import { authCodeFlowConfig } from '../auth-codeflow-config';
import { OAuthService } from 'angular-oauth2-oidc';
import { EventEmitter, Injectable, Output } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, ReplaySubject, Observable, combineLatest, from, interval } from 'rxjs';
import { catchError, filter, map, mergeMap } from 'rxjs/operators';
import { Right } from '../models';
import { UserAccess } from '../models/user-access.interface';
import { USER_ACCESS_STATUS } from '../enums/USER_ACCESS_STATUS.enum';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  @Output() authStatusChanged = new EventEmitter<boolean>();

  private isAuthenticatedSubject$ = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject$.asObservable();

  private isDoneLoadingSubject$ = new ReplaySubject<boolean>();
  public isDoneLoading$ = this.isDoneLoadingSubject$.asObservable();

  public tokenExpiresInSec$ = new BehaviorSubject(0);

  private loggedInUserDetails: RtaUser;
  private loggedInUserRights: RightsByClient[] = [];

  /**
   * Publishes "true" only if all the asynchronous initial login calls have completed and the user ended up being authenticated.
   * Essentially, it combines:
   * - the latest known status of the user (whether they are authorized)
   * - whether all the oauth2 shenanigan calls have been completed :P
   */
  public canActivateProtectedRoutes$: Observable<boolean> = combineLatest([
    this.isAuthenticated$,
    this.isDoneLoading$
  ]).pipe(
    map(values => values.every(b => b))
  );

  constructor(private router: Router, private oauthService: OAuthService, private api: ApiService) {

    this.oauthService.events
      .subscribe(_ => {
        this.isAuthenticatedSubject$.next(this.oauthService.hasValidAccessToken());
      });

    this.oauthService.events
      .pipe(filter(e => ['token_received'].includes(e.type)))
      .subscribe(e => this.oauthService.loadUserProfile());

    this.oauthService.events
      .pipe(filter(e => ['session_terminated', 'session_error'].includes(e.type)))
      .subscribe(e => this.navigateToLoginPage());
  }

  private navigateToLoginPage(): void {
    this.router.navigateByUrl('/login');
  }

  public initializeOAuth2Login(): void {
    this.oauthService.configure(authCodeFlowConfig);

    from(this.oauthService.loadDiscoveryDocument())
      .pipe(
        mergeMap((successEvent) => {
          console.log('successEvent', successEvent);
          return from(this.oauthService.tryLoginImplicitFlow());
        }),
        // @TODO: Handle errors
        catchError((err) => {
          return err;
        })
      ).subscribe(() => {
        if (!this.oauthService.hasValidAccessToken()) {
          if (environment.oAuth2.autoLogin) {
            this.oauthService.initImplicitFlow();
          }
          else {
            this.authStatusChanged.emit(false);
          }
        } else {
          // Succesfully authenticated :)
          this.authStatusChanged.emit(true);
          this.getUserDetails();
        }
      });
  }

  public getUserDetails(): void {
    const email = environment.staging || environment.production ?
      (this.oauthService.getIdentityClaims() as PwcUser).cloudEmail :
        (this.oauthService.getIdentityClaims() as PwcUser).email;

    // Request only the ACTIVE UserAccess relations of the user.
    this.api.getUserByEmail(email, USER_ACCESS_STATUS.ACTIVE).subscribe((result) => {
      this.loggedInUserDetails = result;

      // Process the received user data and assign a proper value to 'this.loggedInUserRights'.
      this.assignLoggedInUserRights(result);

      this.isDoneLoadingSubject$.next(true);

      this.startTokenExpirationCounter();

      console.log('Logged-in User\'s Rights', this.userRights);
    },
      err => {
        // @TODO: Handle errors
        console.log(err);
        this.isDoneLoadingSubject$.next(true);
      });
  }

  private assignLoggedInUserRights(user: RtaUser) {

    // ClientId to RightsByClient.
    let rightsPerClientMap: Map<string, RightsByClient> = new Map();

    user.userAccessUsers.forEach(ua => {

      // If we don't have an entry for this client, create it. Initialise it with the client, but no rights.
      if (!rightsPerClientMap.has(ua.ipowerClient.id)) {
        let newEntry: RightsByClient = {
          client: ua.ipowerClient,
          rights: []
        }
        rightsPerClientMap.set(ua.ipowerClient.id, newEntry);
      }

      // Now, regardless of whether the entry existed or not, add the rights.   -Map does not
      rightsPerClientMap.get(ua.ipowerClient.id).rights = rightsPerClientMap.get(ua.ipowerClient.id).rights.concat(ua.role.rightsList);
    });

    // Finally, pass them all unto the 'loggedInUserRights' variable.
    this.loggedInUserRights = [];
    rightsPerClientMap.forEach((value, key) => this.loggedInUserRights.push(value));
  }

  // This is mostly useful if "autoLogin" is false in environment, so we manually trigger the final step of the OAuth2 login flow.
  login(targetUrl?: string): void {
    this.oauthService.initLoginFlow(targetUrl || this.router.url);
  }

  logout(): void {
    this.loggedInUserDetails = null;
    this.loggedInUserRights = null;
    this.oauthService.logOut(true);

    this.authStatusChanged.emit(false);
    this.router.navigateByUrl('/login');
  }

  isLoggedIn(): boolean {
    return this.oauthService.hasValidAccessToken();
  }

  startTokenExpirationCounter(): void {
    const expiringAt = this.oauthService.getAccessTokenExpiration() ? this.oauthService.getAccessTokenExpiration() : Date.now();
    const now = Date.now();

    let remainingSecs = Math.floor(expiringAt / 1000) - Math.floor(now / 1000);
    const secondsCounter = interval(1000);
    // Subscribe to begin publishing values
    const subscription = secondsCounter.subscribe(n => {
      remainingSecs = remainingSecs > 0 ? remainingSecs - 1 : remainingSecs;
      this.tokenExpiresInSec$.next(remainingSecs);
    });

  }

  /*
   * Public Methods
   */
  public get userDetails(): RtaUser { return this.loggedInUserDetails; }
  public get userRights(): RightsByClient[] { return this.loggedInUserRights; }
  public userHasRightForClient(right: USER_RIGHTS, clientId: string): boolean {
    // return true;   // Bypass. Also has to be set in USER_RIGHTS.isGrantedToUser()
    return this.userRights.find(rdc => rdc.client.id == clientId)?.rights?.find(r => r.code == right.code) != null;
  }
}
