import { Request, Response } from "express"
import prisma from "../../../lib/prisma"

export const findJobsById = async (req: Request, res: Response) => {
    try {
        
        const {id} = req.params

        if(!id) {
            return res.status(404).json({
                message : "Missing required field"
            })
        }

        if(typeof id != 'string') {
            return res.status(401).json({
                message : "Invalid input"
            })
        }

        const isExist = await prisma.jobPost.findFirst({
            where : {
                id : id
            }
        })
        
        if(!isExist) {
            return res.status(404).json({
                message : "Tidak dapat menemukan halaman terkait"
            })
        }


        return res.status(200).json({
            message : "Berhasil",
            data : isExist
        })


    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}