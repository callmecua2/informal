import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import type { CookieOptions } from "express";
import { secretKey } from "../../..";
import { RegisterPayload } from "../../../schema/auth.schema";
import { generateHash } from "../../../lib/hash";

export const secureCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 1000,
  path: "/",
};

export const createNewUser = async (
  req: Request<{}, {}, RegisterPayload>,
  res: Response,
) => {
  try {
    const { email, firstName, lastName, password } = req.body;

    const isExistUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (isExistUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newOTP = crypto.randomInt(100000, 1000000);
    const otpToString = String(newOTP);
    // const hashedOTP = await Bun.password.hash(otpToString, {
    //   algorithm: "bcrypt",
    //   cost: 10,
    // });

    const hashedPassword = await generateHash(password);
    const hashedOTP = await generateHash(otpToString)

    const createNewUser = await prisma.user.create({
      data: {
        email: email,
        firstName: firstName,
        lastName: lastName,
        newOTP: hashedOTP,
        password: hashedPassword,
      },
    });

    const token = jwt.sign(
      { email: createNewUser.email, purpose: "signUp" },
      secretKey,
      { expiresIn: "1h" },
    );

    res.cookie("signUpCookie", token, secureCookieOptions);

    return res.status(201).json({
      message: "Success creating new user",
      user: createNewUser.firstName,
      otp : otpToString
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
