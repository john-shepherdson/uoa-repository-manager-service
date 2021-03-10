import { Checkbox } from 'primeng/checkbox';
import {Component, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import { AuthService } from 'src/app/shared/services/auth.service';
import {FILE_TYPE} from '../../../../shared/enums/FILE_TYPE.enum';
import {IPowerClient} from '../../../../shared/models/ipower-client.interface';
import {IpowerClientsService} from '../../../../shared/services/administration/ipower-clients.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { ErrorHandlingService } from 'src/app/shared/services/error-handling/error-handling.service';

@Component({
  selector: 'app-inbox-search-form',
  templateUrl: './inbox-search-form.component.html',
  styleUrls: ['./inbox-search-form.component.scss']
})
export class InboxSearchFormComponent implements OnInit {
  private iPowerClientSuggestions: IPowerClient[];
  private selectedIPowerClient: IPowerClient;

  constructor(private fb: FormBuilder, private iPowerClientsService: IpowerClientsService, public auth: AuthService, private errorHandlingService: ErrorHandlingService,
    private authService: AuthService
              // ,private inboxSearchService: InboxSearchService
  ) {
  }

  searchCriteriaForm = this.fb.group({
    userId: [this.auth.userDetails.id],
    receivedFrom: [null],
    receivedTo: [null],
    fileCode: [null],
    fileType: [null],
    ignore_status: this.fb.control(false),
    ipowerClientName: [null],
    ipowerClientCode: [null],
    personalData: this.fb.control(false)
  });
  // TODO change me And Call From Back
  FILE_TYPE_ARRAY: { label: any; value: number }[] = Object.keys(FILE_TYPE).map((key, index) => ({label: FILE_TYPE[key], value: index}));
  suggestionsForIpowerClientCode: any;
  iPowerClientNameSuggestions: any;
  iPowerClientCodeSuggestions: any;


  ngOnInit(): void {
  }


  searchIpowerClientCode(event: any): void {

    this.suggestionsForIpowerClientCode = ['asd', 'lets do it', 'i work somehow'];
    // this.mylookupservice.getResults(event.query).then(data => {
    //   this.results = data;
    // });
  }

  public resetForm(): void {
    this.searchCriteriaForm.reset({
      userId: this.searchCriteriaForm.get('userId').value
    });
  }

  autosuggestIPowerClientCode(event) {

    if (event.query.length < 3) {
      this.iPowerClientCodeSuggestions = [];
      return;
    }

    // If the user has the right to Preview of Scheduling Procedure (C03), we use the endpoint that returns all iPowerClients,
    // otherwise, the one that checks for the user's User_Access too. Whether the user can see ANY rule has already been handled by the 'search' button.
    let endpointToSubscribeTo: Observable<IPowerClient[]> = this.authService.userHasRightForClient(USER_RIGHTS.C03, environment.globalRightsClientID)
      ? this.iPowerClientsService.getClientsByCodeOnly(event.query)
      : this.authService.userRights.find(rdc => USER_RIGHTS.C01.isGrantedToUser(rdc.rights)) != null ? this.iPowerClientsService.getClientsByCodeDistinct(event.query) : null;

    endpointToSubscribeTo.subscribe(
      (values: IPowerClient[]) => {
        let temp: string[] = [];
        this.iPowerClientSuggestions = values;
        values.map(val => temp.push(val.clientCode));
        this.iPowerClientCodeSuggestions = temp
      },
      err => this.errorHandlingService.showHttpResponseError(err)
    );
  }

  /*
  * Auto-suggest & Auto-complete IPower Client
  */
 autosuggestIPowerClientName(event): void {

  if (!event.query || event.query.length < 3) {
    this.iPowerClientNameSuggestions = [];
    return;
  }

  // If the user has the right to Preview of Scheduling Procedure (C03), we use the endpoint that returns all iPowerClients,
    // otherwise, the one that checks for the user's User_Access too. Whether the user can see ANY rule has already been handled by the 'search' button.
    let endpointToSubscribeTo: Observable<IPowerClient[]> = this.authService.userHasRightForClient(USER_RIGHTS.C03, environment.globalRightsClientID)
      ? this.iPowerClientsService.getClientsByNameOnly(event.query)
      : this.authService.userRights.find(rdc => USER_RIGHTS.C01.isGrantedToUser(rdc.rights)) != null ? this.iPowerClientsService.getClientsByNameDistinct(event.query) : null;

      endpointToSubscribeTo.subscribe(
        (values: IPowerClient[]) => {
      this.iPowerClientSuggestions = values;

      const temp: string[] = [];
      values.map(val => temp.push(val.name));
      this.iPowerClientNameSuggestions = temp;
    },
    err => this.errorHandlingService.showHttpResponseError(err)
  );
}

  iPowerClientNameSelected(name: string): void {
    this.selectedIPowerClient = this.iPowerClientSuggestions.find(client => client.name === name);
    this.searchCriteriaForm.get('ipowerClientCode').patchValue(this.selectedIPowerClient ? this.selectedIPowerClient.clientCode : '');
    this.searchCriteriaForm.updateValueAndValidity();
  }

  iPowerClientCodeSelected(code: string): void {
    this.selectedIPowerClient = this.iPowerClientSuggestions.find(client => client.clientCode === code);
    this.searchCriteriaForm.get('ipowerClientName').patchValue(this.selectedIPowerClient ? this.selectedIPowerClient.name : '');
    this.searchCriteriaForm.updateValueAndValidity();
  }
}
