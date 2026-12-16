import prisma from "../../../lib/prisma";
import jwt from "jsonwebtoken";
import { secretKey } from "../../../lib/token";
import { Request, Response } from "express";

interface verificationPayload {
  email: string;
  purpose: string;
}

export const verify = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.registerSession;

    if (!token) {
      return res.status(401).json({
        message: "Session is missing",
      });
    }

    if (!secretKey) {
      throw new Error("Missing secret key");
    }

    const decoded = jwt.verify(token, secretKey) as verificationPayload;

    if (decoded.purpose !== "REGISTRATION_OTP") {
      return res.status(403).json({
        message: "Sesi tidak valid",
      });
    }

    const isVerified = await prisma.user.findUnique({
      where: {
        email: decoded.email,
        status: "PENDING",
      },
    });

    if (!isVerified) {
      return res.status(404).json({
        message: "User not exist",
      });
    }

    const { OTP } = req.body;

    if (!OTP) {
      return res.status(400).json({
        message: "Error : Invalid input",
      });
    }

    if (Number(OTP) !== isVerified.otp) {
      return res.status(400).json({
        message: "Kode OTP salah",
      });
    }

    const verifiedUser = await prisma.user.update({
      where: {
        email: decoded.email,
      },
      data: {
        status: "ACTIVE",
        otp: null,
        verificationTried: null,
      },
    });

    res.clearCookie("registerSession", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/users/v1",
    });

    return res.status(200).json({
      message: "Succes verify user",
      user: { email: verifiedUser.email, username: verifiedUser.firstName },
    });
    } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        message: "Sesi verifikasi sudah kadaluarsa, silahkan minta OTP lagi",
      });
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        message: "Sesi tidak valid",
      });
    }

    console.error("Verify OTP Error : ", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
