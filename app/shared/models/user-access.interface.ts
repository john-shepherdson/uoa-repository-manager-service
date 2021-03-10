import { RtaUser } from './rta-user.interface';
import { Role } from './role.interface';
import { IPowerClient } from 'src/app/shared/models/ipower-client.interface';
import { USER_ACCESS_STATUS } from '../enums/USER_ACCESS_STATUS.enum';

export interface UserAccess {
  id: number;
  ipowerClient: IPowerClient;
  role: Role;
  users: RtaUser;
  status: USER_ACCESS_STATUS;
}
