import { JournalVerification } from './../../../../shared/models/journal-verification.interface';
import { CapturingVerification } from './../../../../shared/models/capturing-verification.interface';
import { Template } from 'src/app/shared/models/template.interface';

export interface CreateVerificationRuleFormValue {
  id: number;
  confidenceLevelMinThreshold: number;
  clientId: string
  categoryId: number;
  subCategoryCode: string;
  verificationRuleStatus: string;
  capturingVerification: CapturingVerification;
  journalVerification: JournalVerification;
  alteryxRoutineId: string;
  template: Template;
}
