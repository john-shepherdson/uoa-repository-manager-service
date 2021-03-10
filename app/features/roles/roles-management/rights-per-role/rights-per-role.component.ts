import { Category } from 'src/app/shared/models/category.interface';
import { Role } from './../../../../shared/models/role.interface';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { Right } from 'src/app/shared/models';
import { AuthService } from 'src/app/shared/services/auth.service';
import { RolesService } from 'src/app/shared/services/roles-users-management/role.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import { RightsCategory } from 'src/app/shared/models/rights-category.interface';

@Component({
  selector: 'app-rights-per-role',
  templateUrl: './rights-per-role.component.html',
  styleUrls: ['./rights-per-role.component.scss']
})

export class RightsPerRoleComponent implements OnInit {

  @Input() role: Role;
  @Output() valueChange = new EventEmitter<Role>();
  categories: RightsCategory[] = [];
  selectedValues: number[] = [];
  rights: Right[] = [];
  temp:number[]=[];
  isSelectedAll : boolean;


  constructor(private auth: AuthService, private roleservice: RolesService, private notifications: NotificationsHandlingService) { }

  ngOnInit(): void {
    this.loadCategories();
    if (this.auth.userRights.find(t => t.client.id == environment.globalRightsClientID)?.rights) {
      this.rights = this.auth.userRights.find(t => t.client.id == environment.globalRightsClientID)?.rights;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectedValues = this.role?.rightsList?.map((item: Right) => item.id);

  }

  loadCategories(): void {
    this.roleservice.getCategory().subscribe(result => {
      this.categories = result;
    },
      error => {
      });
  }

  filterRights(rightslist: Right[]): any[] {
    return rightslist.filter(i => i.isGlobal === this.role.isGlobal);
  }

  filterCategories(categories: RightsCategory[]): any[] {
    return categories.filter(i => i.rights.some(i=>i.isGlobal === this.role.isGlobal));
  }

  checkAllCheckBoxes(){
    if(!this.isSelectedAll){
      this.temp = [];
      this.categories.filter(i => i.rights.some(i=>i.isGlobal === this.role.isGlobal)).map(i=>i.rights.filter(i=>i.isGlobal === this.role.isGlobal).forEach(i=>this.temp.push(i.id)));
      this.selectedValues = this.temp;
      this.isSelectedAll = true;
    }else{
      this.selectedValues = [];
      this.isSelectedAll = false;
    }
  }

  rightsIsDisabled(): boolean {
    if (USER_RIGHTS.G03.isGrantedToUser(this.rights)) {
      return false;
    } else {
      return true;
    }
  }

  updateRights(): void {
    this.role.rightsList = Object.assign(this.selectedValues.map((item) => { return { id: item } }));
    this.roleservice.update(this.role).subscribe(result => {
      this.valueChange.emit(result);
      this.auth.getUserDetails();
      this.notifications.showUpdateRightsSuccess();
    },
      error => {
      });

  }
}
