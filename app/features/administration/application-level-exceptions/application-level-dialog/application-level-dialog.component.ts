import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ApplicationLevelExceptionService } from 'src/app/shared/services/administration/application-level-exception.service';

@Component({
  selector: 'app-application-level-dialog',
  templateUrl: './application-level-dialog.component.html',
  styleUrls: ['./application-level-dialog.component.scss']
})
export class ApplicationLevelDialogComponent implements OnInit {
  @Input() displayDialog: boolean;
  @Input() header: string;
  @Input() trace: string;
  @Output() cancelled = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  cancel() {
    this.cancelled.emit(true);
  }

}
