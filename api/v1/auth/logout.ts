import { Request, Response } from "express";
import { secureCookieOptions } from "./create";

export const userLogout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("loginUser", secureCookieOptions);

    return res.status(200).json({
      message: "Logout Success",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
