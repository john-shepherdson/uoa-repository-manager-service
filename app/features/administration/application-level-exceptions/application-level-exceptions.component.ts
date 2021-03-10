import { Component, OnInit } from '@angular/core';
import { Page } from 'src/app/shared/models/paging/page.interface';
import { SystemException } from 'src/app/shared/models/system-exception.interface';

@Component({
  selector: 'app-application-level-exceptions',
  templateUrl: './application-level-exceptions.component.html',
  styleUrls: ['./application-level-exceptions.component.scss']
})
export class ApplicationLevelExceptionsComponent implements OnInit {

  searchResults: Page<SystemException> = null;
  paginationEventRequest: { page: number, offset: number } ;
  loading: boolean;

  constructor() { }

  ngOnInit(): void {
  }

  searchMade(results) {
    this.searchResults = results;
  }

  passloading(loading) {
    this.loading = loading;
  }

  paginationEvent(paginationEvent) {
    this.paginationEventRequest = paginationEvent;
  }

}
