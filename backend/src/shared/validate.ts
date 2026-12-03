import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { fail } from "../shared";
export const validate =
  (schema: ZodType) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const field = issue.path.join(".") || "body";
        (errors[field] ??= []).push(issue.message);
      }
      res.status(400).json(fail("Validation failed", errors));
      return;
    }
    req.body = result.data;
    next();
  };