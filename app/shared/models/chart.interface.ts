export interface PieModel {
  labels: string[];
  datasets: dataset[];
}

export interface dataset {
  data: number[];
  backgroundColor: string[];
  hoverBackgroundColor: string[];
}
