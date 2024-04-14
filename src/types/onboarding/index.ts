export enum CompletionStatus {
  PENDING = 0,
  GENERAL_INFO = 1,
  SKILL = 2,
  WORK_HISTORY = 3,
  CERTIFICATION = 4,
  EDUCATION = 5,
  COMPLETED = 5, // if completed show the last page
}

export interface IGetAllOnboardingResponse {
  survey: {
    completionStatus: CompletionStatus;
  };
}

export interface IMonthYear {
  month: string;
  year: string;
}
