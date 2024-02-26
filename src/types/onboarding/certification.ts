export default interface ICertification {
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
