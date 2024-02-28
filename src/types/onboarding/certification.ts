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
  title: "",
  issuingOrganization: "",
  issueDate: {
    month: "",
    year: "",
  },
  expirationDate: {
    month: "",
    year: "",
  },
  credentialId: "",
  credentialUrl: "",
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
