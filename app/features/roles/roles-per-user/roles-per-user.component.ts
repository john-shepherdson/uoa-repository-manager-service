import { RtaUser } from './../../../shared/models/rta-user.interface';
import { Component, OnInit, ViewChild } from '@angular/core';
import { SearchUser } from '../../../shared/models/request/search-user.interface';
import { SearchUserComponent } from './search-user/search-user.component';
import { SearchResponse } from 'src/app/shared/models/search-response.interface';
import { UsersService } from 'src/app/shared/services/roles-users-management/user.service';
import { Page } from 'src/app/shared/models/paging/page.interface';

@Component({
  selector: 'app-roles-per-user',
  templateUrl: './roles-per-user.component.html',
  styleUrls: ['./roles-per-user.component.scss']
})
export class RolesPerUserComponent implements OnInit {
  searchRequest: SearchUser;
  users: SearchResponse<RtaUser>;
  loading: boolean;
  selectedUser: RtaUser;
  paginationEventRequest: { page: number, offset: number };


  constructor(private userservice: UsersService) { }


  @ViewChild(SearchUserComponent, { static: false })
  searchUserComponent: SearchUserComponent;



  ngOnInit(): void {
  }

  lastSearchCriteria: {
    userCode: string,
    name: string,
    surname: string,
    email: string,
    status: string
  };

  searchByCriteria(pageNumber = 0, pageSize = 10): void {
    // this.searchInitiated.emit(true);
    this.loading = true;
    this.searchRequest = this.searchUserComponent.searchCriteriaForm.value;
    this.userservice.searchByCriteriaPaged(pageNumber, pageSize,this.searchRequest,'search').subscribe((result: Page<RtaUser>) => {
      this.users = result;
      console.log(this.users);
      this.loading = false;
    },
      error => {
        this.loading = false;
      });
  }

  public passData(user: RtaUser): void {
    this.selectedUser = user;
  }

  paginationEvent(paginationEvent) {
    this.paginationEventRequest = paginationEvent;
    this.searchByCriteria(this.paginationEventRequest.page, this.paginationEventRequest.offset);
  }

  passEvent(passEvent ) {
    if(passEvent){
      if(this.paginationEventRequest != undefined){
        this.searchByCriteria(this.paginationEventRequest.page, this.paginationEventRequest.offset);
      }else{
        this.searchByCriteria(0, 10);
      }
    }
  }

  clear() {
    this.searchUserComponent.resetForm();
  }



}
