import { NotFoundError } from "../../shared/AppError";
import { ResourceRepository } from "./resource.repository";
import { CreateResourceDto } from "./resource.schema";

export class ResourceService{
  constructor(private repo: ResourceRepository){}
    getAll(){
      return this.repo.findAll();
    }

    async getById(id:number){
      const data = await this.repo.findById(id)
      if(!data){
        throw new NotFoundError(`Resource ${id} not found`)
      }
      return data
    }

    create(dto:CreateResourceDto){
      return this.repo.create(dto)
    }
  
}