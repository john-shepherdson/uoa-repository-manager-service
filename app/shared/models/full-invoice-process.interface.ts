import {LookupData} from './lookup-data.interface';
import {JournalEntry} from './journal-entry.interface';
import {AlteryxException} from './alteryx-exception.interface';
import {AlteryxUnhandledData} from './alteryx-unhandled-data.interface';
import {FilesPerProcess} from './files-per-process.interface';
import {ProcessFailedRecord} from './process-failed-record.interface';

export interface FullInvoiceProcess {
  id: number;
  processCreationDatetime: Date;
  documentClassificationId: number;
  processStatus: LookupData;
  userId: string;
  filesPerProcess: FilesPerProcess[];
  recordsPerProcess: any;
  journalEntries: JournalEntry[];
  alteryxExceptions: AlteryxException[];
  alteryxUnhandled: AlteryxUnhandledData[];
  failedRecords: ProcessFailedRecord[];
}
