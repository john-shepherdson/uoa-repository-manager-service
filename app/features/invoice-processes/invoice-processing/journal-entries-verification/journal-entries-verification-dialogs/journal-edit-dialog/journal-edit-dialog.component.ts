import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from "primeng/dynamicdialog";
import { JournalEntry } from '../../../../../../shared/models/journal-entry.interface';
import { JournalDialogEditService } from '../../../../../../shared/services/journal-dialog-edit.service';

@Component({
  selector: 'app-journal-edit-dialog',
  templateUrl: './journal-edit-dialog.component.html',
  styleUrls: ['./journal-edit-dialog.component.scss']
})
export class JournalEditDialogComponent implements OnInit {

  journal: JournalEntry;
  iframeUrl: SafeResourceUrl;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig,
              private journalDialogEditService: JournalDialogEditService,
              public sanitizer: DomSanitizer) {
    this.config.width = '95vw';
    this.config.height = '85vh';
    this.config.header = this.config.data.title;
    this.journal = this.config.data.journalEntry;
  }

  ngOnInit(): void {
    this.journalDialogEditService.getIframe(String(this.journal.id)).subscribe(url => {
      this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    });
  }

  refreshIFrame(){
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl((document.getElementById('theIFrame') as HTMLIFrameElement).src);
  }

}
