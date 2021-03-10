import { DocumentClassification } from "./document-classification.interface";

export interface DocumentSubclassification {
  subclassificationId: number;
  subclassificationName: string;
  documentClassification: DocumentClassification;
}
