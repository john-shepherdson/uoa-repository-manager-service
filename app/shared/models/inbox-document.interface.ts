import { FILE_TYPE } from '../enums/FILE_TYPE.enum';
import { DocumentClassification } from './document-classification.interface';
import { DocumentSubclassification } from './document-subclassification.interface';
import { ReceivedFiles } from './receivedFiles.interface';
import { StatusPerDocument } from './status-per-document.interface';

export interface ReceivedFile extends ReceivedFiles {

  //This data comes from IMANAGER  (Valasides)
  downloadingProcedureId: number;
  dmsWorkspacePath: string;
  iPowerClientCode: number;
  iPowerClientName: string;
  statusPerDocument: StatusPerDocument;

  //This data comes from Adones
  abbyClassification: DocumentClassification;
  abbySubClassification: DocumentSubclassification;
}