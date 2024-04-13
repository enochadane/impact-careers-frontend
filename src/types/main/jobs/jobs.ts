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
  totalCount: number;
  savedJobs: ISavedJobResponse[];
}

export interface IRecommendedJobResponse {
  job: IJobResponse;
}

export interface IGetRecommededJobsResponse {
  totalCount: number;
  recommendedJobs: IRecommendedJobResponse[];
}

export interface IJobsState {
  detailJob: IJobResponse | null;
}
