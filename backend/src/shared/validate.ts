import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { fail } from "../shared";

type Source = "body" | "params" | "query"
export const validate =
  (schema: ZodType,source: Source="body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const errors: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const field = issue.path.join(".") || source;
        (errors[field] ??= []).push(issue.message);
      }
      res.status(400).json(fail("Validation failed", errors));
      return;
    }
    if(source === 'query'){
      res.locals.query = result.data
    }else{
        req[source] = result.data;
    }
   
    next();
  };

  export const getQuery = <T>(res: Response): T => res.locals.query as T;