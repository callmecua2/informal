import prisma from "../../../../lib/prisma"
import { Request, Response } from "express"

interface editedPostPayload {
    title ? : string
    description ? : string
    salary ? : number
    location ? : string
    requirements ? : string
}

export const edit = async (req : Request<{}, {}, editedPostPayload>, res : Response) => {
    try {
        
        const {title, description, salary, location, requirements} = req.body;
        
        if(title && typeof title != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if (description && typeof description != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if (salary && typeof salary != 'number') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if (location && typeof location != 'string'){
            return res.status(400).json({
                message : "Invalid input"
            })
        }

        if (requirements && typeof requirements != 'string') {
            return res.status(400).json({
                message : "Invalid input"
            })
        }


        const data = "dataset"
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}