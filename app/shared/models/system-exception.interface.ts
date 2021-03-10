export interface SystemException {
  id: number;
  processId: number;
  clientId: string;
  jobName: string;
  dmsFileCode: string;
  message: string;
  cause: string;
  creationDatetime : Date;
  trace: string;
}
