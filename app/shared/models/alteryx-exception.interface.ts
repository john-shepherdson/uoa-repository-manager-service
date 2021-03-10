import {Record} from './record.interface';
import {LookupData} from './lookup-data.interface';

export interface AlteryxException {

  id: number;
  record: Record[];
  alteryxExceptionStatus: LookupData;
  alteryxRoutineId: number;
  alteryxExceptionDescription: string;
}
