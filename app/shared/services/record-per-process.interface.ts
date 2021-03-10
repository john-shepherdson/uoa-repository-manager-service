import { LookupData } from './../models/lookup-data.interface';
import { Record } from './../models/record.interface';

export interface RecordPerProcess {
  id: number;
  record: Record;
  recordStatus: LookupData;
  alteryxJobId: string;
}
