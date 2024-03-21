export interface IGetJobsResponse {
  id: string;
  title: string;
  description: string;
  companyName: string;
  time: string;
  salary: string;
  location: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJobsState {
  detailJob: IGetJobsResponse | null;
}
