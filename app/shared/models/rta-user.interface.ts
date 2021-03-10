import { UserAccess } from './user-access.interface';
export interface RtaUser {
  id: number;
  name: string;
  surname: string;
  email: string;
  status: string;
  userCode: string;
  userAccessUsers: UserAccess[];
}
