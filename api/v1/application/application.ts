import { Request, Response } from "express";
import prisma from "../../../lib/prisma";



export const applicationWatch = async (req: Request, res: Response) => {
    try {

       const id = req.params;

       if(!id) {
        return res.status(401).json({
            message : "Invalid input"
        })
       }

       const readJobPost = await prisma.jobPost.findFirst({
        where : {
            id : id
        }, select : {
            id : true,
            title : true,
            description : true,
            application : {
                select : {
                    userId : true,
                    status : true
                }
            }
        }
       })

       if(!readJobPost) {
        return res.status(404).json({
            message : "Data tidak ditemukan"
        })
       }

       return res.status(200).json({
        message : "Berhasil",
        data : readJobPost
       })

        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}