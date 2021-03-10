import { PieModel } from './chart.interface';

export interface DashboardSection {
  type: string;
  totalClients: number;
  totalProcesses: number;
  totalExceptions: number;
  totalUnhandled: number;
  totalPages: number;
  totalElements: number;
  pie?: PieModel;
  selectedElements: number;
  selectedPage: number;
  resultsLoading: boolean;
  aggregatedResults: ProcessesPerClient[];
}

export interface ProcessesPerClient {
  clientName?: string;
  clientId: string;
  processesNumber: number;
  unhandledNumber: number;
  exceptionsNumber: number;
}
