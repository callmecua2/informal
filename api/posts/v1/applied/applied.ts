import { Request, Response } from "express";
import prisma from "../../../../lib/prisma";


export const applied = async (req:Request, res:Response) => {
    try {

        
        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}