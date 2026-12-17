import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import { secureCookieOptions } from "./create";
import { verifyHash } from "../../../lib/hash";
import { LoginInput } from "../../../schema/auth.schema";
import { generateLoginToken } from "../../../lib/token";
import { UserLogin } from "../../../types/authcookies";

export const loginUser = async (req: Request<{}, {}, LoginInput>, res: Response) => {
  try {
    const { email, password } = req.body;
    
    const checkUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!checkUser) {
      return res.status(404).json({
        message: "User does not exist",
      });
    }

    if (checkUser.status !== "ACTIVE") {
        return res.status(403).json({
            message : "User belum terverifikasi. Silahkan verifikasi ulang"
        })
    }
 
    const verifyPassword = await verifyHash(password, checkUser.password);

    if (!verifyPassword) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    const loginPayload : UserLogin = {
        id : checkUser.id,
        firstName : checkUser.firstName,
        status : checkUser.status,
    }

    const token = generateLoginToken(loginPayload)

    res.cookie("loginCookies", token, secureCookieOptions);

    return res.status(200).json({
      message: "Login Success",
    });


  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
