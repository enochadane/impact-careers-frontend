export default interface ICertification {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: {
    month: string;
    year: string;
  };
  expirationDate: {
    month: string;
    year: string;
  };
  credentialId: string;
  credentialUrl: string;
}

export const emptyCertification: ICertification = {
  id: "",
  title: "Hello",
  issuingOrganization: "Hello",
  issueDate: {
    month: "January",
    year: "2023",
  },
  expirationDate: {
    month: "January",
    year: "2024",
  },
  credentialId: "Hello",
  credentialUrl: "http://www.google.com",
};

export interface ICertificationDateFormatted {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: Date;
  expirationDate: Date;
  credentialId: string;
  credentialUrl: string;
}

export interface IGetCertificationsResponse {
  certifications: ICertificationDateFormatted[];
}

export interface IPostCertificationResponse {
  certification: ICertificationDateFormatted;
}

export interface IEditCertificationResponse {
  updatedCertification: ICertificationDateFormatted;
}
