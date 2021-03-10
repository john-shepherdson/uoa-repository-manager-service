import { FILE_TYPE } from './../enums/FILE_TYPE.enum';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() { }

  public base64ToFile(base64Data: string, contentType: FILE_TYPE): Blob {
    const byteString = window.atob(base64Data);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([int8Array], { type: this.convertContentType(contentType) });
    return blob;
  }

  public convertContentType(type: FILE_TYPE): string {
    switch (type) {
      case FILE_TYPE.DOC:
        return 'application/msword';
      case FILE_TYPE.DOCX:
        return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      case FILE_TYPE.PDF:
        return 'application/pdf';
      case FILE_TYPE.PNG:
        return 'image/png';
      case FILE_TYPE.XLS:
        return 'application/vnd.ms-excel';
      case FILE_TYPE.XLSX:
        return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    }
  }
}
