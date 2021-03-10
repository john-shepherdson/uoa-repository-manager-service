import {ReceivedFile} from './inbox-document.interface';
import {LookupData} from './lookup-data.interface';
import { ReceivedFiles } from './receivedFiles.interface';


export interface InboxBatch {
  batchId: number;
  documentCurrentStatusId: LookupData;
  documentStatusLastUpdate: Date;
  statusPerDocRecId: number;
  receivedFile: ReceivedFiles;
}
