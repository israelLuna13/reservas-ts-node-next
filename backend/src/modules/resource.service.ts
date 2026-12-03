import { ResourceRepository } from "./resource.repository";
import { CreateResourceDto } from "./resource.schema";

export class ResourceService{
  constructor(private repo: ResourceRepository){}
    getAll(){
      return this.repo.findAll();
    }

    create(dto:CreateResourceDto){
      return this.repo.create(dto)
    }
  
}