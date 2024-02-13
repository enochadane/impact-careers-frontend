export const getURLWithQueryParams = (base: any, params: any) => {
  const query = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value as string)}`)
    .join("&");
  return `${base}?${query}`;
};

export const LINKEDIN_OAUTH_URL = getURLWithQueryParams(
  "https://www.linkedin.com/oauth/v2/authorization",
  {
    response_type: "code",
    client_id: process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID,
    scope: process.env.NEXT_PUBLIC_LINKEDIN_SCOPE,
    redirect_uri: process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT,
  }
);

export const GOOGLE_OAUTH_URL = getURLWithQueryParams(
  "https://accounts.google.com/o/oauth2/v2/auth",
  {
    response_type: "code",
    client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    scope: process.env.NEXT_PUBLIC_GOOGLE_SCOPE,
    redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT,
    state: "secure-code",
  }
);

export const FACEBOOK_OAUTH_URL = getURLWithQueryParams(
  "https://www.facebook.com/dialog/oauth",
  {
    response_type: "code",
    client_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID,
    scope: process.env.NEXT_PUBLIC_FACEBOOK_SCOPE,
    redirect_uri: process.env.NEXT_PUBLIC_FACEBOOK_REDIRECT,
    state: "secure-code",
  }
);
