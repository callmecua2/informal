import { Request, Response } from "express";
import prisma from "../../../lib/prisma";

interface updateUserPayload {
    phone ? : string
    firstName ? : string
    lastName ? : string
    address ? : string
    city ? : string
    province ? : string
}

export const update = async (req: Request<{}, {}, updateUserPayload>, res: Response) => {
    try {


        const {phone, firstName, lastName, address, city, province} = req.body;

        


        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}