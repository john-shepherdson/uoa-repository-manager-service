import { Right } from './right.interface';
import { IPowerClient } from './ipower-client.interface';

export interface RightsByClient {
  client: IPowerClient;
  rights: Right[];
}
