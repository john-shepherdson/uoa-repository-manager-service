import { IPowerClient } from "../ipower-client.interface";

export interface SearchSystemException {
  processId: number;
  jobName: string;
  dmsFileCode: string;
  dateFrom: Date;
  dateTo: Date;
  clientId: IPowerClient;
}
