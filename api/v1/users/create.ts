import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import type { CookieOptions } from "express";


interface newUser {
    email : string
    firstName : string
    lastName ? : string
}

   export const secureCookieOptions : CookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000,
        path: '/',
    };

export const secretKey = "a83cc788169571fd800a582544847474c10a83a5790222c809905bdac0f35939"

export const create = async (req : Request<{}, {}, newUser>, res : Response, ) => {
    try {
        
    const {email, firstName, lastName} = req.body;
    
    if (!email || !firstName) {
        return res.status(400).json({
            message : "Missing required field"
        })
    }

    if (typeof email  != 'string' || typeof firstName != 'string') {
        return res.status(400).json({
            message : "Invalid input"
        })
    }

    if(lastName || typeof lastName != 'string') {
        return res.status(400).json({
            message : "Invalid input at lastName"
        })
    }

    const isExistUser = prisma.user.findUnique({
        where : {
            email : email
        }
    })

    if(!isExistUser) {
        return res.status(400).json({
            message : "User has already exist"
        })
    }

    const newOTP = crypto.randomInt(100000, 999999);
    const otpToString = String(newOTP)
    const hashedOTP = await Bun.password.hash(otpToString, {
      algorithm : "bcrypt",
      cost : 10  
    })


    const createNewUser = await prisma.user.create({
        data : {
            email : email,
            firstName : firstName,
            lastName : lastName,
            newOTP : hashedOTP
        }
    })

    const token = jwt.sign({email : createNewUser.email, purpose : "signUp"}, secretKey, {expiresIn : "1h"})

    

    res.cookie('signUpCookie', token, secureCookieOptions)

    return res.status(201).json({
        message : "Success crating new user",
        user : createNewUser.firstName
    })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}