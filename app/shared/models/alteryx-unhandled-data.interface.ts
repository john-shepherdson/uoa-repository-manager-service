import {Record} from './record.interface';
import {LookupData} from './lookup-data.interface';

export interface AlteryxUnhandledData {
  id:string;
  record: Record;
  alteryxUnhandledStatus: LookupData;
}

