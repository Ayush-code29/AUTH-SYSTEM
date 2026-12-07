import { env } from "../config/env.js";

const commonOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.COOKIE_SAME_SITE,
  path: "/"
};

export function setAuthCookies(res, accessToken, refreshToken) {
  res.cookie("accessToken", accessToken, {
    ...commonOptions,
    maxAge: env.ACCESS_COOKIE_MAX_AGE_MS
  });

  res.cookie("refreshToken", refreshToken, {
    ...commonOptions,
    maxAge: env.REFRESH_COOKIE_MAX_AGE_MS
  });
}

export function clearAuthCookies(res) {
  res.clearCookie("accessToken", commonOptions);
  res.clearCookie("refreshToken", commonOptions);
}
