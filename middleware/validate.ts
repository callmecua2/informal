import { Request, Response, NextFunction } from "express";
import { z } from "zod";

type RequestSchema = z.ZodType<{
  body?: unknown;
  query?: Record<string, unknown>;
  params?: Record<string, unknown>;
}>;

export const validate = (schema: RequestSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await schema.safeParseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      return res.status(400).json({
        status: "error",
        message: "Validasi gagal",
        errors: z.flattenError(result.error).fieldErrors,
      });
    }

    if (result.data.body !== undefined) {
      req.body = result.data.body;
    }
    if (result.data.query) {
      Object.assign(req.query, result.data.query);
    }
    if (result.data.params) {
      Object.assign(req.params, result.data.params);
    }

    next();
  };
};