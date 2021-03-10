import { Template } from './template.interface';
import { DocumentClassification } from './document-classification.interface';
import { IPowerClient } from './ipower-client.interface';
import { CapturingVerification } from './capturing-verification.interface';
import { JournalVerification } from './journal-verification.interface';

export interface VerificationRule {
  id: number;
  confidenceLevelMinThreshold: number;
  alteryxRoutineId: string;
  verificationRuleStatus: string;
  client: IPowerClient;
  docClassificationCategory: DocumentClassification
  template: Template;
  capturingVerification: CapturingVerification;
  journalVerification: JournalVerification;
}
