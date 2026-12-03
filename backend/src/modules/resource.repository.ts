   import {prisma} from '../lib/prisma'
import { CreateResourceDto } from './resource.schema'

export class ResourceRepository{
   findAll(){
    return prisma.resource.findMany()
   }

   create(data: CreateResourceDto){
    return prisma.resource.create({data})
   }
   
        
    
}