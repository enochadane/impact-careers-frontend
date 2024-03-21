export interface IUploadedCV {
  isLocal: boolean;
  file: File | null;
  name: string;
}

export interface IApplyJobState {
  currentStep: number;
  uploadedCV: IUploadedCV | null;
}
