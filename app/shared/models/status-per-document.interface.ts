import { LookupData } from './lookup-data.interface';
import { ReceivedFiles } from './receivedFiles.interface';

export interface StatusPerDocument {
  statusPerDocRecId: number;
  batchId: number;
  documentStatusLastUpdate: Date;
  documentCurrentStatusId: LookupData;
  receivedFile: ReceivedFiles;
}
