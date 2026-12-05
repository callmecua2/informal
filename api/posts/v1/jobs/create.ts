import { Request, Response } from "express";
import prisma from "../../../../lib/prisma";

interface jobPostPayload {
    title : string
    description : string
    salary ? : number
    location ? : string 
    requirement ? : string
}

export const jobPost = async (req: Request<{}, {}, jobPostPayload>, res : Response) => {
    try { 

        const {title, description, salary, location, requirement} = req.body;
        const user = req.user;

        if(!title || !description) {
            return res.status(400).json({
                message : "Missing required field"
            })
        }

        if(typeof title != 'string' || typeof description != 'string') {
            return res.status(400).json({
                message : "Invalid input type"
            })
        }

        if(salary && typeof salary != 'number'){
              return res.status(400).json({
                message : "Invalid input type"
            })
        }

        if (location && typeof location != 'string') {
              return res.status(400).json({
                message : "Invalid input type"
            })
        }

        if (requirement && typeof requirement != 'string') {
              return res.status(400).json({
                message : "Invalid input type"
            })
        }

        const createJobPost = await prisma.jobPost.create({
            data : {
                title : title,
                description : description,
                createdBy : user.firstName,
                salary : salary,
                location : location,
                requirements : requirement
            }
        })

        return res.status(201).json({
            message : "Success create job posts",
            data : createJobPost
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}