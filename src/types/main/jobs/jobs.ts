export interface IJobResponse {
  id: string;
  title: string;
  description: string;
  companyName: string;
  time: Date;
  salary: string;
  location: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IGetJobsResponse {
  totalCount: number;
  jobs: IJobResponse[];
}

export interface ISavedJobResponse {
  job: IJobResponse;
}

export interface IGetSavedJobsResponse {
  savedJobs: ISavedJobResponse[];
}

export interface IGetRecommededJobsResponse {
  recommendedJobs: ISavedJobResponse[];
}

export interface IJobsState {
  detailJob: IJobResponse | null;
}
