import prisma from "../../../lib/prisma";
import { Request, Response } from "express";
import { generateLoginToken } from "../../../lib/token";
import { UserLogin } from "../../../types/authcookies";

interface loginPayload {
    email : string
    password : string
}


export const login = async (req : Request<{}, {}, loginPayload>, res : Response) => {
    try {
        
        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(401).json({
                message : "Missing required field"
            })
        }
        
        if(typeof email != 'string' || typeof password != 'string') {
            return res.status(401).json({
                message : "Wrong input format"
            })
        }

        if(password.length < 8) {
            return res.status(401).json({
                message : "Password must be at least 8 characters"
            })
        }

        const checkUser = await prisma.user.findUnique({
            where : {
                email : email,
                password : password
            }
        })

        if(!checkUser) {
            return res.status(404).json({
                message : "User does not exist"
            })
        }

        const missing = "Missing address"

        const payload : UserLogin = {
            id : checkUser.id,
            firstName : checkUser.firstName,
            status : checkUser.status,
            address : checkUser.address ? checkUser.address : missing
        }

        const token = generateLoginToken(payload)

        res.cookie('loginSession', token, {
            httpOnly : true,
            secure : process.env.NODE_ENV === 'production',
            sameSite : 'lax',
            maxAge : 2 * 60 * 60 * 1000,
            path : '/'
        })

        res.status(200).json({
            message : "Login Success"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}