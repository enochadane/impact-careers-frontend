export interface IAuthState {
  signup: ISignupState;
  login: ILoginState;
}

export interface ILoginState {
  email: string;
  rememberMe: boolean;
}

export interface ISignupState {
  role: string;
  firstName: string;
  lastName: string;
  email: string;
  companyName?: string;
  position?: string;
  agreedToTerms: boolean;
}

export interface ILoginRequest {
  email: string;
}

export interface IOtpRequest {
  email: string;
  otp: string;
}

export interface IOtpResponse {
  accessToken: string;
  refreshToken: string;
}

export interface ISignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  companyName?: string;
  position?: string;
  roleNames: [string];
}

export interface ISignupResponse {
  message: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface IRefreshTokenResponse {
  message: string;
  accessToken: string;
}

export interface IAuthErrorResponse {
  data: {
    message: string;
    error: string;
  };
}
