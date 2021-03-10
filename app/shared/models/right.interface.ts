import { RightsCategory } from './rights-category.interface';
import { Role } from './role.interface';
import { IPowerAssignment } from './index';

export interface Right {
  id: number;
  name: string;
  code: string;
  isGlobal: boolean;
  rightsCategory: RightsCategory;
  rolesList: Role[];
  ipowerAssignment: IPowerAssignment;
}
