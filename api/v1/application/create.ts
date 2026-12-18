import { Request, Response } from "express"
import prisma from "../../../lib/prisma"

export const createApplication = async (req: Request, res: Response) => {
   try {

    const userId = req.user.id

    const {postId} = req.body

    if(!postId) {
        return res.status(401).json({
            message : "Missing required field"
        })
    }

    if(typeof postId != 'string') {
        return res.status(401).json({
            message : "Invalid input"
        })
    }

    const findJobsById = await prisma.jobPost.findUnique({
        where : {
            id : postId
        }
    })

    if(!findJobsById) {
        return res.status(404).json({
            message : "Tidak dapat menemukan halaman terkait"
        })
    }
    
    const applyJobs = await prisma.application.create({
        data : {
            postId : postId,
            userId : userId
        }
    })

    if(!applyJobs) {
        return res.status(400).json({
            message : "Terjadi kesalahan"
        })
    }

    return res.status(201).json({
        message : "Berhasil mengirimkan lamaran",
        data : applyJobs.id
    })


   } catch (error) {
    console.error(error)
    return res.status(500).json({
        message : "Internal server error"
    })
   } 
}