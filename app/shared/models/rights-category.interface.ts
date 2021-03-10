import { Right } from 'src/app/shared/models';
export interface RightsCategory {
  id: number;
  name: string;
  rights: Right[];
}
