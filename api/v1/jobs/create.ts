import { Request, Response } from "express"
import prisma from "../../../lib/prisma"
import { JobPostPayload } from "../../../schema/post.schema"


export const createJobs = async (req: Request<{}, {}, JobPostPayload>, res: Response) => {
    try {

        const userId = req.user.id
        const {title, description, salary, location, requirements} = req.body
        
        const createJobPost = await prisma.jobPost.create({
            data : {
                title : title,
                description : description,
                salary : salary,
                location : location,
                requirements : requirements,
                userId : userId
            }
        })


        return res.status(201).json({
            message : "Berhasil membuat post",
            data : createJobPost.title
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}