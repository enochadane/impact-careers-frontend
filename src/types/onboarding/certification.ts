import { IMonthYear } from ".";

export default interface ICertification {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: IMonthYear;
  expirationDate: IMonthYear;
  credentialId: string;
  credentialUrl: string;
}

export const emptyCertification: ICertification = {
  id: "",
  title: "",
  issuingOrganization: "",
  issueDate: { month: "", year: "" },
  expirationDate: { month: "", year: "" },
  credentialId: "",
  credentialUrl: "",
};

export interface ICertificationResponse {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: Date;
  expirationDate: Date;
  credentialId: string;
  credentialUrl: string;
}

export interface IGetCertificationsResponse {
  certifications: ICertificationResponse[];
}
