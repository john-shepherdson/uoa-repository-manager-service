import {FILE_TYPE} from '../enums/FILE_TYPE.enum';

export interface InboxSearchCriteriaInterface {
  receivedFrom: Date;
  receivedTo: Date;
  fileCode: string;
  fileType: FILE_TYPE;
  //TODO change me in the future front and back
  ignore_status: boolean;
  ipowerClientName: string;
  ipowerClientCode: string;
  personalData: boolean;
  userId: string;
}
