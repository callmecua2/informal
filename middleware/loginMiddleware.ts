import { Request, Response, NextFunction } from "express";
import { verifyLoginToken } from "../lib/token";

export const loginMiddleware = async (req : Request, res : Response, next : NextFunction) => {
    try {

        const token = req.cookies.loginSession;

        if(!token) {
            return res.status(401).json({
                message : "Unauthorized Access"
            })
        }

        const decoded = verifyLoginToken(token)

        if(!decoded) {
            return res.status(401).json({
                message : "Invalid token"
            })
        }

        req.user = decoded
        next()
    } catch (error) {
        console.error("Error invalid token", error)
        return res.status(500).json({
            message : "Invalid token"
        })
    }
}