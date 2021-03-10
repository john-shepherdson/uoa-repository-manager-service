import {FilesPerProcess} from './files-per-process.interface';
import {LookupData} from './lookup-data.interface';

export interface InvoiceProcess {
  id: number;
  processCreationDatetime: Date;
  documentClassificationId: number;
  processStatus: LookupData;
  userId: string;
  filesPerProcess: FilesPerProcess[];
}
