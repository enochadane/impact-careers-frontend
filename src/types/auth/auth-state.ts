export default interface AuthState {
  token: string;
  signup: {
    role: string;
    firstName: string ;
    lastName: string;
    email: string;
    agreedToTerms: boolean;
  };
  login: {
    email: string;
    rememberMe: boolean;
  };
}
