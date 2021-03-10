import {InvoiceMasterData} from './invoice-master-data.interface';

export interface Record {
  id: number;
  documentClassificationId: number;
  documentSubclassificationId: number;
  ipowerClientId: number;
  dmsFileCode: string;
  abbyyConfidenceLvl: number;
  abbyyTemplate: string;
  invoiceMasterData: InvoiceMasterData;
}
