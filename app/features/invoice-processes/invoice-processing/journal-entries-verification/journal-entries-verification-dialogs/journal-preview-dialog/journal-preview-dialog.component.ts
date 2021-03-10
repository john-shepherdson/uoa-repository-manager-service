import {Component, Input, OnInit} from '@angular/core';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {JournalEntry} from '../../../../../../shared/models/journal-entry.interface';
import {JournalEditDialogComponent} from '../journal-edit-dialog/journal-edit-dialog.component';

@Component({
  selector: 'app-journal-preview-dialog',
  templateUrl: './journal-preview-dialog.component.html',
  styleUrls: ['./journal-preview-dialog.component.scss']
})
export class JournalPreviewDialogComponent implements OnInit {

  @Input() displayDialog: boolean;
  journal: JournalEntry;
  baseIndex: number;
  journalPageIterator: number;

  constructor(public ref: DynamicDialogRef
    , public config: DynamicDialogConfig
    , private dialogService: DialogService) {
    this.config.width = '60vw';
    this.config.height = '80vh';
    this.config.header = this.config.data.title;
    this.baseIndex = this.config.data.index;
    this.journalPageIterator = this.baseIndex;
    this.journal = this.config.data.journalsList[this.baseIndex];
  }

  ngOnInit(): void {

  }

  onEdit(): void {

    // TODO: Add action of edit
    this.dialogService.open(JournalEditDialogComponent, {data: {journalEntry: this.journal, title: 'Edit of Journal Entries'}});
    this.ref.close();
  }

  onPost(): void {

    // TODO: Add action of post

    this.ref.close();
  }

  closeDialog(): void {
    this.ref.close();
  }

  goPreviousJournal(): void {
    if ( this.journalPageIterator > 0 ) {
      this.journalPageIterator--;
      this.journal = this.config.data.journalsList[this.journalPageIterator];
    }
  }

  goNextJournal(): void {
    if ( this.config.data.journalsList !== null && this.config.data.journalsList.length > 0 ) {
      if ( this.journalPageIterator < (this.config.data.journalsList.length - 1) ) {
        this.journalPageIterator++;
        this.journal = this.config.data.journalsList[this.journalPageIterator];
      }
    }

  }

}
