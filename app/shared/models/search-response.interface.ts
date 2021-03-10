export interface SearchResponse<T> {
    totalPages: number;
    totalElements: number;
    data: T[];
  }