import Cookies from "js-cookie";

export const setCookie = (key: string, value: string, options?: object) => {
  Cookies.set(key, value, options);
};

export const getCookie = (key: string) => {
  return Cookies.get(key);
};

export const removeCookie = (key: string) => {
  Cookies.remove(key);
};

export const saveToken = (
  {
    accessToken = "",
    refreshToken = "",
  }: { accessToken?: string; refreshToken?: string },
  rememberMe = false,
) => {
  if (rememberMe) {
    const expirationDate = new Date();
    expirationDate.setFullYear(expirationDate.getFullYear() + 5); // Expires after 5 years
    if (accessToken) {
      setCookie("accessToken", accessToken, {
        expires: expirationDate,
      });
    }
    if (refreshToken) {
      setCookie("refreshToken", refreshToken, {
        expires: expirationDate,
      });
    }
  } else {
    if (accessToken) {
      setCookie("accessToken", accessToken);
    }
    if (refreshToken) {
      setCookie("refreshToken", refreshToken);
    }
  }
};

export const removeToken = () => {
  removeCookie("accessToken");
  removeCookie("refreshToken");
};

export const getAccessToken = () => {
  return getCookie("accessToken");
};
