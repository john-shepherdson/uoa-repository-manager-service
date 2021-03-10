import {LookupData} from './lookup-data.interface';
import {ReceivedFile} from './inbox-document.interface';

export interface DownloadingProcedureMetadata {
  id: number;
  downloadingProcedureStart: Date;
  downloadingProcedureFinish: Date;
  downloadingProcedureStatusId: LookupData;
  estimatedTime: Date;
  receivedFiles: ReceivedFile[];
}
