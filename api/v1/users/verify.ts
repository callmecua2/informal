import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import jwt from 'jsonwebtoken'
import type { CookieOptions } from "express";

interface OTP {
  otp: string | number;
}

interface signUpPayload {
    email : string
    purpose : string
}

const secretKey = "a83cc788169571fd800a582544847474c10a83a5790222c809905bdac0f35939"


export const verify = async (req: Request<{}, {}, OTP>, res: Response) => {
  try {
    const { otp } = req.body;

    if (otp === undefined || otp === null) {
      return res.status(400).json({ message: "Missing required field" });
    }

    if (!otp) {
      return res.status(400).json({
        message: "Missing required field",
      });
    }

    const otpToString = String(otp);

    const token = req.cookies?.signUpCookie

    const verifyToken = jwt.verify(token, secretKey) as signUpPayload

    if (!verifyToken) {
      return res.status(400).json({
        message : "Oops your session has expired, please login again"
      })
    }

    if(typeof verifyToken.purpose != 'string' && verifyToken.purpose !== "signUp") {
      return res.status(400).json({
        message : "Invalid Token"
      })
    }

    const findUser = await prisma.user.findUnique({
      where: {
        email: verifyToken.email,
      },
    });


    if (!findUser) {
      return res.status(404).json({
        message: "Something wrong happen",
      });
    }

    const isMatched = await Bun.password.verify(otpToString, findUser.newOTP);

    if (!isMatched) {
      return res.status(400).json({
        message: "Wrong OTP Password",
      });
    }

    const verifyUser = await prisma.user.update({
      where: {
        email: findUser.email,
      },
      data: {
        status: "ACTIVE",
        newOTP: "",
      },
    });

    const secureCookieOptions : CookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000,
        path: '/',
    };

    res.clearCookie('signUpCookie', secureCookieOptions)

    return res.status(200).json({
      message: "Success verify account",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
