   import {prisma} from '../../lib/prisma'
import { CreateResourceDto } from './resource.schema'

export class ResourceRepository{
   findAll(){
    return prisma.resource.findMany()
   }

   findById(id:number){
      return prisma.resource.findUnique({
         where:{
            id
         }
      })
   }

   create(data: CreateResourceDto){
    return prisma.resource.create({data})
   }
   
        
    
}