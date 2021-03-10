import { IPowerClient } from './ipower-client.interface';
import { Category } from './category.interface';
import { DocumentClassification } from './document-classification.interface';
export interface Template {
  id: number;

  // The 'category' field in Template objects comes from a different backend DTO than the pure Category model,
  // and thus does NOT have a DocumentClassification field. Use the documentClassification field below.
  category: Category;

  subCategoryCode: string;
  abbyyTemplate: string;
  client: IPowerClient;
  documentClassification: DocumentClassification;
}
