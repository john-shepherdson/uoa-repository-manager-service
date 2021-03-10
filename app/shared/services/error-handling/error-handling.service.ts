import { TranslateService } from '@ngx-translate/core';
import { RTAErrorMessage } from './../../enums/rta-error-message';
import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlingService {

  constructor(private messageService: MessageService, private translate: TranslateService) { }

  showHttpResponseError(error: HttpErrorResponse): void {
    this.messageService.add({
      severity: 'error',
      summary: this.translate.instant('RTA_ERRORS.TITLE_ERROR'),
      detail: this.httpErrorResponseToMessage(error)
    });
  }

  showErrorMessage(message: string): void {
    this.messageService.add({
      severity: 'error',
      summary: this.translate.instant('RTA_ERRORS.TITLE_ERROR'),
      detail: message
    });
  }

  clearErrors(): void {
    this.messageService.clear();
  }

  private httpErrorResponseToMessage(error: HttpErrorResponse): string {
    if (error && error.status === 0) {
      return this.translate.instant(`RTA_ERRORS.${RTAErrorMessage.TIMEOUT.toString()}`);
    }
    const errMsg = this.translate.instant(`RTA_ERRORS.${error.message}`);
    return errMsg ?? this.translate.instant('RTA_ERRORS.UNKNOWN_ERROR');
  }
}
