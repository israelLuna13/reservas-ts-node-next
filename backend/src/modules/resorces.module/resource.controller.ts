import type { Request, Response, NextFunction } from "express";
import {  ok } from "../../shared";
import { ResourceService } from "./resource.service";
import { CreateResourceDto } from "./resource.schema";
export class ResourceController {
  constructor(private service: ResourceService) {}
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await this.service.getAll();
      res.status(200).json(ok("Resources got successfully", data));
    } catch (err) {
      next(err);// express toma el error, busca el middleware de errores (middleware de 4 parametros)
    }
  };

  getById= async(req:Request<{id:string}>,res:Response)=>{
    const resource = await this.service.getById(Number(req.params.id))
    res.status(200).json(ok("Resource retrieved suceccfully", resource))
  }

  create = async (req: Request<{}, unknown, CreateResourceDto>, res: Response, next: NextFunction) => {
    try {
      const response = await this.service.create(req.body);
      res.status(201).json(ok("Resource created successfully", response));
    } catch (err) {
      next(err);
    }
  };
}
