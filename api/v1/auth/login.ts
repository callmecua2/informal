import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import jwt from "jsonwebtoken";
import { secureCookieOptions } from "./create";
import { secretKey } from "../../..";
import { verifyHash } from "../../../lib/hash";

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (email === undefined || email === null) {
      return res.status(400).json({
        message: "Missing required field",
      });
    }
    if (typeof email != "string") {
      return res.status(400).json({
        message: "Invalid input",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Missing required field",
      });
    }

    if (typeof password != 'string') {
         return res.status(400).json({
        message: "Missing required field",
      });
    }

    if (password.length < 8) {
         return res.status(400).json({
        message: "Missing required field",
      });
    }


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
    const verifyPassword = await verifyHash(password, checkUser.password)

    if(!verifyPassword) {
        return res.status(401).json({
            message  : "Password salah"
        })
    }

    const token = jwt.sign(
      { email: checkUser.email, purpose: "pendingLogin" },
      secretKey,
      { expiresIn: "1h" },
    );

    res.cookie("loginPending", token, secureCookieOptions);

    return res.status(200).json({
        message : "Login Success"
    })
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
