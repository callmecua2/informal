import { Request, Response } from "express";
import prisma from "../../../lib/prisma";
import { ApplicationStatus } from "../../../generated/prisma/enums";


interface allowedStatusforUpdate {
    status : ApplicationStatus
}

export const updateProgress = async (req: Request, res:Response) => {
    try {

        const {id} = req.params;
        const {status} : allowedStatusforUpdate = req.body

        if (!id) {
            return res.status(401).json({
                message : "Missing required field"
            })
        } 
        
        if(typeof id != "string") {
            return res.status(401).json({
                message : "Invalid input"
            })
        }

        if(!status) {
            return res.status(401).json({
                message : "Invalid input"
            })
        }

        if (typeof status != 'string') {
            return res.status(401).json({
                message : "Invalid input"
            })
        }
        
        const findApplication = await prisma.application.findFirst({
          where : {
            id : id
          }
        })
        
        if(!findApplication) {
            return res.status(404).json({
                message : "Tidak dapat menemukan halaman terkait"
            })
        }

        const updateApplicationStatus = await prisma.application.update({
            where : {
                id : findApplication.id
            }, data : {
                status : 'ACCEPTED'
            }
        })


        
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message : "Internal server error"
        })
    }
}