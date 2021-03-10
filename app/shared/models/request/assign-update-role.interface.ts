import { RtaUser } from './../rta-user.interface';
import { Role } from '../role.interface';
import { IPowerClient } from 'src/app/shared/models/ipower-client.interface';
import { UserAccess } from '../user-access.interface';

export interface AssignUpdateRole {
  id: number;
  ipowerClient: IPowerClient;
  role: Role;
  users: RtaUser;
}