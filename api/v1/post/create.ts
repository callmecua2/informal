import prisma from "../../../lib/prisma";
import { Request, Response } from "express";
import { JobPostPayload } from "../../../schema/post.schema";

export const create = async (
  req: Request<{}, {}, JobPostPayload>,
  res: Response,
) => {
  try {
    const auth = req.user.id;
    const { title, description, salary, location, requirements } = req.body;
    
    const createPost = await prisma.jobPost.create({
      data: {
        title,
        description,
        salary,
        location,
        requirements,
        userId: auth,
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    });

    return res.status(200).json({
      message: "Success",
      title: createPost.title,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      messsage: "Internal server error",
    });
  }
};
