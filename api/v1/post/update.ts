import prisma from "../../../lib/prisma";
import { Request, Response } from "express";

export const update = async (req: Request, res : Response) => {
    try {

        

        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}