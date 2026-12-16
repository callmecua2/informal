import { secretKey } from "..";
import { emptyKey } from "..";

import jwt from "jsonwebtoken";
import { UserLogin } from "../types/authcookies";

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
