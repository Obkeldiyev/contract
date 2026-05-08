import axios from "axios";
import qs from "qs";
import { env } from "../config/env";
import { OneIdTokenResponse, OneIdUserResponse } from "../types/oneid.types";

export class OneIdService {
  static getAuthorizationUrl(state: string): string {
    const params = new URLSearchParams({
      response_type: "one_code",
      client_id: env.oneId.clientId,
      redirect_uri: env.oneId.redirectUri,
      scope: env.oneId.scope,
      state
    });

    return `${env.oneId.authUrl}?${params.toString()}`;
  }

  static async exchangeCodeForToken(code: string): Promise<OneIdTokenResponse> {
    const response = await axios.post<OneIdTokenResponse>(
      env.oneId.authUrl,
      qs.stringify({
        grant_type: "one_authorization_code",
        client_id: env.oneId.clientId,
        client_secret: env.oneId.clientSecret,
        code,
        redirect_uri: env.oneId.redirectUri
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        timeout: 5000
      }
    );

    return response.data;
  }

  static async getUserByAccessToken(accessToken: string): Promise<OneIdUserResponse> {
    const response = await axios.post<OneIdUserResponse>(
      env.oneId.authUrl,
      qs.stringify({
        grant_type: "one_access_token_identify",
        client_id: env.oneId.clientId,
        client_secret: env.oneId.clientSecret,
        access_token: accessToken,
        scope: env.oneId.scope
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        timeout: 5000
      }
    );

    return response.data;
  }

  static async logout(accessToken: string): Promise<unknown> {
    const response = await axios.post(
      env.oneId.authUrl,
      qs.stringify({
        grant_type: "one_log_out",
        client_id: env.oneId.clientId,
        client_secret: env.oneId.clientSecret,
        access_token: accessToken,
        scope: env.oneId.scope
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        timeout: 5000
      }
    );

    return response.data;
  }
}