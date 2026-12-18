import { Request, Response } from "express"
import prisma from "../../../lib/prisma"

interface jobSearchQuery {
    salary ? : number,
    location ? : string,
    skills ? : string
}

export const findJobs = async (req: Request<{}, {}, {}, jobSearchQuery>, res: Response) => {
    try {
        
        const {salary, location, skills} = req.query

        if(typeof salary != 'number' || salary < 1) {
            return res.status(401).json({
                message : "Error : Invalid input"
            })
        }
        
        if (typeof location != "string") {
             return res.status(401).json({
                message : "Error : Invalid input"
            })
        }

           if (typeof skills != "string") {
             return res.status(401).json({
                message : "Error : Invalid input"
            })
        } 

        const searchJobs = await prisma.jobPost.findMany({
            where : {
                salary : salary,
                location : location
            }
        })

        return res.status(200).json({
            message : "Berhasil mencari data",
            data : searchJobs
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}