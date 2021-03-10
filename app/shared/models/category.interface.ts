import { DocumentClassification } from "./document-classification.interface";

export interface Category {
  id: number;
  documentClassification?: DocumentClassification;
  categoryName: string;
  categoryCode: string;
}
