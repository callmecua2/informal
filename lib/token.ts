import dotenv from "dotenv";
dotenv.config();

import jwt from "jsonwebtoken";
import { UserLogin } from "../types/authcookies";

export const secretKey = process.env.SECRET_KEY;
const emptyKey = "Secret Key is not found";

export function generateLoginToken(payload: UserLogin) {
  if (!secretKey) {
    throw new Error(emptyKey);
  }
  return jwt.sign(payload, secretKey, { expiresIn: "5m" });
}

export function verifyLoginToken(token: string): UserLogin | null {
  if (!secretKey) {
    throw new Error(emptyKey);
  }

  try {
    return jwt.verify(token, secretKey) as UserLogin;
  } catch (error) {
    console.error("JWT verification error : ", error);
    return null;
  }
}
