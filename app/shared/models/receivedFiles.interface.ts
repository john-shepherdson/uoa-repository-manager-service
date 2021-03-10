import { FILE_TYPE } from '../enums/FILE_TYPE.enum';
import { DownloadingProcedureMetadata } from './downloading-procedure-metadata.interface';

export interface ReceivedFiles {
  id: number;
  downloadingProcedureMetadata: DownloadingProcedureMetadata;
  dmsFileCode: string;
  dmsFileName: string;
  dmsFileType: FILE_TYPE;
  dmsPersonalData: boolean;
  dmsClientCode: string;
  rtaReceivedDate: Date;
  dmsInsertedDate: Date;
  rtaFolderPath: string;
  dmsDocumentNumber : string;
  rtaFileName: string;
}
