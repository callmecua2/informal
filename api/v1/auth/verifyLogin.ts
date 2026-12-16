import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import jwt from "jsonwebtoken";
import { secureCookieOptions } from "./create";
import { UserLogin } from "../../../types/authcookies";
import { generateLoginToken } from "../../../lib/token";
import { secretKey } from "../../..";

interface loginPendingCookie {
  email: string;
  purpose: string;
}

export const verifyLogin = async (req: Request, res: Response) => {
  try {
    const { otp } = req.body;

    if (otp === undefined || otp === null) {
      return res.status(400).json({
        message: "Missing required field",
      });
    }

    const token = req.cookies?.loginPending;

    if (!token) {
      return res.status(400).json({
        message: "Unauthorized Access",
      });
    }

    const verifyToken = jwt.verify(token, secretKey) as loginPendingCookie;

    if (!verifyToken) {
      return res.status(400).json({
        message: "Oops your session has expired, please login again",
      });
    }

    if (
      typeof verifyToken.purpose !== "string" &&
      verifyToken.purpose !== "pendingLogin"
    ) {
      return res.status(400).json({
        message: "Invalid Token",
      });
    }

    const verifyOTP = await prisma.user.findUnique({
      where: {
        email: verifyToken.email,
        otp: otp,
      },
    });

    if (!verifyOTP) {
      return res.status(404).json({
        message: "Wrong OTP",
      });
    }

    let emptyOTP;

    const updateUserOTP = await prisma.user.update({
      where: {
        email: verifyToken.email,
      },
      data: {
        otp: emptyOTP,
      },
    });

    res.clearCookie("loginPending", secureCookieOptions);

    const payload: UserLogin = {
      id: updateUserOTP.id,
      firstName: updateUserOTP.firstName,
      status: updateUserOTP.status,
      address: updateUserOTP.address ? updateUserOTP.address : "missing",
    };

    const loginToken = generateLoginToken(payload);

    res.cookie("loginUser", loginToken, secureCookieOptions);

    return res.status(200).json({
      message: "Login Success, redirecting in seconds",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
