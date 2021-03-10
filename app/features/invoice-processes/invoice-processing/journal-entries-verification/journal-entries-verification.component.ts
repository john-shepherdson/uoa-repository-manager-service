import { JournalEntry } from './../../../../shared/models/journal-entry.interface';
import { Component, Input, OnInit } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { JournalPreviewDialogComponent } from './journal-entries-verification-dialogs/journal-preview-dialog/journal-preview-dialog.component';
import { JournalEditDialogComponent } from './journal-entries-verification-dialogs/journal-edit-dialog/journal-edit-dialog.component';
import {JournalViewDialogComponent} from "./journal-entries-verification-dialogs/journal-view-dialog/journal-view-dialog.component";

@Component({
  selector: 'app-journal-entries-verification',
  templateUrl: './journal-entries-verification.component.html',
  styleUrls: ['./journal-entries-verification.component.scss']
})
export class JournalEntriesVerificationComponent implements OnInit {

  @Input() set journalEntries(journalEntries: JournalEntry[]) {

    // This setter may be called on page setup without arguments.
    if (!journalEntries) {
      return;
    }

    this._journalEntries = journalEntries;

    // Now we have to pick a unique JournalEntry per recordId, for it to hold the 'edit' & 'post' buttons.
    let recordToEntryMap = new Map<number, number>();

    for (let entry of journalEntries) {
      // If this recordId has already been processed, proceed to the next one.
      if (recordToEntryMap.has(entry.recordId)) {
        continue;
      }

      // Otherwise, create it and keep track of its entry.
      recordToEntryMap.set(entry.recordId, entry.id);
    }

    // Now that we are finished, keep only the entryIds we found. We have no use for their respective recordIds.
    recordToEntryMap.forEach((value, key) => this.buttonHoldingEntriesIDsArray.push(value));
  }

  _journalEntries: JournalEntry[] = [];
  buttonHoldingEntriesIDsArray: number[] = [];   // An array bearing the IDs of all entries for which the 'edit' & 'post' buttons should be displayed.

  first: number = 0;
  rows: number = 4;
  loading = false;

  constructor(private dialogService: DialogService) { }

  ngOnInit(): void {
  }

  onPagination(event) {
    // Since the requested InvoiceProcess comes along with all of its JournalEntries, we simply have to slice the 'journalEntries' input to match each requested page.
    // The slicing is requested by the template (see html table's 'value' attribute).
    this.first = event.first;
  }

  // tslint:disable-next-line:typedef
  previewJournalEntry(journalEntry: JournalEntry, rowIndex: number) {
    this.dialogService.open(JournalPreviewDialogComponent, { data: { journalsList: this._journalEntries, index: rowIndex, title: 'Previewing of Journal Entries' } });
  }

  editJournalEntry(journalEntry: JournalEntry) {
    // TODO: perhaps add argument for iframe??
    this.dialogService.open(JournalEditDialogComponent, { data: { journalEntry, title: 'Edit of Journal Entries' } });
  }

  viewJournalEntry(journalEntry: JournalEntry) {
    this.dialogService.open(JournalViewDialogComponent, { data: { journalEntry, title: 'View of Journal Entries' } });
  }

  postJournalEntry(journalEntry: JournalEntry) {
    // TODO:
  }
}
