import { ErrorHandlingService } from './../../../../shared/services/error-handling/error-handling.service';
import { RtaUser } from './../../../../shared/models/rta-user.interface';
import { UserAccess } from './../../../../shared/models/user-access.interface';
import { IPowerClient } from 'src/app/shared/models/ipower-client.interface';
import { Component, OnInit, Input, SimpleChanges, EventEmitter, Output } from '@angular/core';
import { Right, Role } from 'src/app/shared/models';
import { ConfirmationService } from 'primeng/api';
import { AssignUpdateRole } from 'src/app/shared/models/request/assign-update-role.interface';
import { AuthService } from 'src/app/shared/services/auth.service';
import { UsersService } from 'src/app/shared/services/roles-users-management/user.service';
import { RolesService } from 'src/app/shared/services/roles-users-management/role.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment'
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';

@Component({
  selector: 'app-user-roles',
  templateUrl: './user-roles.component.html',
  styleUrls: ['./user-roles.component.scss']
})
export class UserRolesComponent implements OnInit {
  @Input() user: RtaUser;
  @Output() valueChange = new EventEmitter();
  selectedRole: Role;
  assignNewRole: AssignUpdateRole;
  selectedIpowerClient: string;
  rights: Right[];
  newIPowerClient: IPowerClient;
  userIPowerClient: UserAccess[];
  roles: Role[] = [];
  ipowerClientCodeSuggestions: string[];
  iPowerClientSuggestion: IPowerClient[];
  loading : boolean;
  userRights: Right[] = [];
  checkIfUserHasValue: boolean;


  constructor(
    private confirmationService: ConfirmationService,
    private auth: AuthService,
    private userservice: UsersService,
    private roleservice: RolesService,
    private errorHandlingService: ErrorHandlingService,
    private notificationService: NotificationsHandlingService
  ) { }

  ngOnInit(): void {
    if (this.auth.userRights.find(t => t.client.id == environment.globalRightsClientID)?.rights) {
      this.userRights = this.auth.userRights.find(t => t.client.id == environment.globalRightsClientID)?.rights;
    }
    this.roleservice.getRoles().subscribe(result => {
      this.roles = result;
    },
      error => {
      });
    console.log(this.userIPowerClient);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.user) {
      this.userIPowerClient = this.user?.userAccessUsers?.map((item) => item);
      this.checkIfUserHasValue = false;
      this.checkIfUserHasValue = this.user?.userAccessUsers?.some(x => x.status == 'Active');
    }


  }

  isDisabled(user: RtaUser): boolean {
    if (user != null && USER_RIGHTS.G04.isGrantedToUser(this.userRights)) {
      return false;
    } else {
      return true;
    }
  }


  autosuggestIPowerClientCode(event) {
    if (!event.query || event.query.length < 3) {
      this.ipowerClientCodeSuggestions = [];
      return;
    }
    this.userservice.getClientsByCode(event.query as string).subscribe(
      (values) => {
        let temp: string[] = [];
        this.iPowerClientSuggestion = values;
        values.map(val => temp.push(val.clientCode));
        this.ipowerClientCodeSuggestions = temp;
      },
      err => this.errorHandlingService.showHttpResponseError(err)
    );
  }

  disableUserRole(id: number): void {
    console.log(this.userIPowerClient);
    this.confirmationService.confirm({
      accept: () => {
        this.loading = true;
        this.userservice.disableUserRole(id).subscribe(result => {
          this.valueChange.emit(result);
          this.notificationService.showDisableUserRoleSuccess();
          this.loading = false;
        },
          error => {
            console.log('error');
            this.loading = false;
          });
      }, reject: () => {
        this.loading = false;
      }
    });
  }

  assignmentNewRole(): void {
    if (this.selectedRole.isGlobal) {
      this.newIPowerClient = Object.assign({ id: "PWC" });
    } else {
      this.newIPowerClient = this.iPowerClientSuggestion.find(client => client.clientCode === this.selectedIpowerClient);
    }
    this.assignNewRole = { id: null, ipowerClient: Object.assign(this.newIPowerClient), role: Object.assign(this.selectedRole), users: Object.assign(this.user) };
    console.log(this.assignNewRole);
    this.userservice.assignNewRole(this.assignNewRole).subscribe(result => {
      this.notificationService.showAssignmentNewRoleSuccess();
      this.valueChange.emit(result);
    },
      error => {
        console.error(error); // TODO: Handle this via a Messaging Service
      });

  }


}
