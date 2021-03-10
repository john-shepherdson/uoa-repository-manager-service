import {LookupData} from './lookup-data.interface';
import {ProcessStatus} from "./process-status.interface";

export interface ProcessHistory {
  id: number;
  processStatus: ProcessStatus;
  processStatusUpdate: LookupData;
  processHistoryDescription: string;
  userId: string;
}
