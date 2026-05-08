import { Request, Response } from "express";
import { OneIdService } from "../services/oneid.service";
import { createState, verifyState } from "../utils/stateStore";
import { env } from "../config/env";

export class OneIdController {
  static redirectToOneId(req: Request, res: Response) {
    const state = createState();

    res.cookie("oneid_state", state, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 5 * 60 * 1000
    });

    const url = OneIdService.getAuthorizationUrl(state);

    return res.redirect(url);
  }

  static async callback(req: Request, res: Response) {
    try {
      const code = String(req.query.code || "");
      const state = String(req.query.state || "");
      const cookieState = String(req.cookies.oneid_state || "");

      if (!code) {
        return res.status(400).json({
          success: false,
          message: "OneID code not found"
        });
      }

      if (!state || !cookieState || state !== cookieState || !verifyState(state)) {
        return res.status(400).json({
          success: false,
          message: "Invalid OneID state"
        });
      }

      const tokenData = await OneIdService.exchangeCodeForToken(code);

      if (!tokenData.access_token) {
        return res.status(400).json({
          success: false,
          message: "Access token not received",
          data: tokenData
        });
      }

      const userData = await OneIdService.getUserByAccessToken(tokenData.access_token);

      if (userData.ret_cd !== "0" || userData.valid !== "true") {
        return res.status(400).json({
          success: false,
          message: "OneID user is not valid",
          data: userData
        });
      }

      const safeUser = {
        pinfl: userData.pin,
        fullName: userData.full_name,
        firstName: userData.first_name,
        lastName: userData.mid_name,
        fatherName: userData.sur_name,
        passport: userData.pport_no,
        phone: userData.mob_phone_no,
        email: userData.email,
        birthDate: userData.birth_date,
        gender: userData.gd,
        userType: userData.user_type,
        tin: userData.tin,
        legalInfo: userData.legal_info || []
      };

      console.log("ONEID_LOGIN_SUCCESS", {
        pinfl: safeUser.pinfl,
        fullName: safeUser.fullName,
        date: new Date().toISOString()
      });

      res.clearCookie("oneid_state");

      return res.json({
        success: true,
        message: "OneID login successful",
        user: safeUser
      });

    } catch (error: any) {
      console.error("ONEID_ERROR", error.response?.data || error.message);

      return res.status(500).json({
        success: false,
        message: "OneID integration error",
        error: error.response?.data || error.message
      });
    }
  }
}