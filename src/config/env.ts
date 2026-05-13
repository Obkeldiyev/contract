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
    client_id: required("ONEID_CLIENT_ID"),
    client_secret: required("ONEID_CLIENT_SECRET"),
    scope: required("ONEID_SCOPE"),
    redirect_uri: required("ONEID_REDIRECT_URI")
  }
};
