import { UserAccess } from './user-access.interface';
import { Right } from './index';

export interface Role {
  id: number;
  name: string;
  description: string;
  readOnly: boolean;
  status: boolean;
  canBeDeleted: boolean;
  isGlobal: boolean;
  rightsList: Right[];
  userAccessRoles: UserAccess[];
}
