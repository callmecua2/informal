import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { secureCookieOptions } from "./create";
import { secretKey } from "../../..";

export const loginUser = async (req: Request, res : Response) => {
    try {

        const {email} = req.body;

        if(email === undefined || email === null) {
            return res.status(400).json({
                message : "Missing required field"
            })
        }

        if (typeof email != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        const checkUser = await prisma.user.findUnique({
            where : {
                email : email
            }
        })

        if(!checkUser) {
            return res.status(404).json({
                message : "User does not exist"
            })
        }

        const createOTP = crypto.randomInt(100000, 999999);

        const inputOTP = await prisma.user.update({
            where : {
                email : checkUser.email
            },
            data : {
                otp : createOTP
            }
        })

        const token = jwt.sign({email : checkUser.email, purpose : "pendingLogin"}, secretKey, {expiresIn : "1h"})
        
        res.cookie("loginPending", token, secureCookieOptions)
        
        return res.status(200).json({
            message : "Please check 6 digits OTP we've sent to your email"
        })
        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}