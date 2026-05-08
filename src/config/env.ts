import dotenv from "dotenv";

dotenv.config();

function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  port: Number(process.env.PORT || 3000),

  frontendSuccessUrl: required("FRONTEND_SUCCESS_URL"),
  frontendErrorUrl: required("FRONTEND_ERROR_URL"),

  oneId: {
    authUrl: required("ONEID_AUTH_URL"),
    clientId: required("ONEID_CLIENT_ID"),
    clientSecret: required("ONEID_CLIENT_SECRET"),
    scope: required("ONEID_SCOPE"),
    redirectUri: required("ONEID_REDIRECT_URI")
  }
};