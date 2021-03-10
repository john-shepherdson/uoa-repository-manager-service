export interface IPowerClient {
  id: string;
  name: string;
  status: string;
  clientCode: string;
  bcServer: string;
  bcPort: string;
  bcDbInstance: string;
  hotFolderId: string;
  confidenceMinLvl: number;
  confidenceMaxLvl: number;
}
