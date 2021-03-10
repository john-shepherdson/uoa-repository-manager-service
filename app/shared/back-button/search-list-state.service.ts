import { Injectable } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { Table } from 'primeng/table';

@Injectable()
export class SearchListStateService {

  private searchState: any = {};
  private page: number ;
  private lastPageVisit :number = -1;
  private event: LazyLoadEvent;
  private table : Table;

  constructor() { }

  public getTable() {
    return this.table;
  }

  public setTable(table : Table) {
   this.table = table ;
  }

  public getEvent() {
    return this.event;
  }

  public setEvent(event : LazyLoadEvent) {
   this.event = event ;
  }

  public getState() {
    return this.searchState;
  }

  public setState(state: any) {
    this.searchState = state;
  }

  public getLastPageVisit() {
    return this.lastPageVisit;
  }

  public setLastPageVisit(page: number) {
    this.lastPageVisit = page;
  }

  public getPage(): number {
    return this.page;
  }

  public setPage(page: number) {
    this.page = page;
  }

  public resetLastPage(){
    this.lastPageVisit = -1;
  }

  public clearState() {
    this.searchState = {};
    this.page = null;
  }

}
