import {Component, OnInit} from '@angular/core';
import {JournalEntry} from '../../../../../../shared/models/journal-entry.interface';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {JournalDialogViewService} from '../../../../../../shared/services/journal-dialog-view.service';

@Component({
  selector: 'app-journal-view-dialog',
  templateUrl: './journal-view-dialog.component.html',
  styleUrls: ['./journal-view-dialog.component.scss']
})
export class JournalViewDialogComponent implements OnInit {

  journal: JournalEntry;
  iframeUrl: SafeResourceUrl;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig,
              private journalDialogViewService: JournalDialogViewService,
              public sanitizer: DomSanitizer) {
    this.config.width = '95vw';
    this.config.height = '85vh';
    this.config.header = this.config.data.title;
    this.journal = this.config.data.journalEntry;
  }

  ngOnInit(): void {
    this.journalDialogViewService.getIframe(String(this.journal.id)).subscribe(url => {
      this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    });
  }

  refreshIFrame(){
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl((document.getElementById('theIFrame') as HTMLIFrameElement).src);
  }

}
