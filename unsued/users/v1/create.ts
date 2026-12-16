import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { secretKey } from "../../../lib/token";

interface userPayload {
    email : string;
    firstName : string;
    lastName ? : string;
    password : string;
}


export const create = async (req: Request<{}, {}, userPayload>, res: Response) => {
    try {

        const {email, firstName, lastName, password} = req.body

        if(!email || !firstName || !password) {
            return res.status(400).json({
                message : "Missing required field"
            })
        }

        const isExist = await prisma.user.findUnique({
            where : {
                email : email
            }
        })

        if(isExist) {
            return res.status(400).json({
                message : "This email already used"
            })
        }

        if (typeof email != 'string' || typeof firstName != 'string' || typeof password != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if (lastName && typeof typeof lastName != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if(password.length < 8) {
            return res.status(400).json({
                message : "Password must be 8 characters"
            })
        }

        let OTP = crypto.randomInt(100000, 999999)

        const createNewUser = await prisma.user.create({
            data : {
                email : email,
                firstName : firstName,
                lastName : lastName,
                password : password,
                otp : OTP
            }
        })

        const Key = secretKey

        if(!Key) {
            throw new Error("Missing secret key")
        }

        const token = jwt.sign({email : createNewUser.email, purpose : "REGISTRATION_OTP"}, Key, {expiresIn : '5m'})

        res.cookie('registerSession', token, {
            httpOnly : true,
            secure : process.env.NODE_ENV === 'production',
            sameSite : 'lax',
            maxAge : 300000,
            path : '/api/users/v1'
        })

        return res.status(201).json({
            message : "Please check your email to verified"
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}
