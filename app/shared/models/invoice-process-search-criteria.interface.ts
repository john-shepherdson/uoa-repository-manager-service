import { FILE_TYPE } from './../enums/FILE_TYPE.enum';
export interface InvoiceProcessCriteriaInterface {
  userId: string;
  fromDate: Date;
  toDate: Date;
  docClassification: string;
  fileCode: string;
  fileType: FILE_TYPE;
  processId: number;
  processStatus: string;
  ipowerClientName: string;
  ipowerClientCode: string;
  personalData: boolean;
  username: string;
}
