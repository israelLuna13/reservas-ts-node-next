import { ReservationStatus } from '@prisma/client';
import {z} from 'zod'

export const createReservationSchema= z.object({
    resourceId: z.number().int().positive(),
    startsAt:z.string().datetime({offset:true}).transform((s)=> new Date(s)),
    endsAt:z.string().datetime({offset:true}).transform((s)=> new Date(s)),

}).superRefine((val,ctx)=>{
    if(val.endsAt <=val.startsAt){
        ctx.addIssue({
            code:"custom",
            path:["endsAt"],
            message: "End date must be after start date"
        })
    }
})

export const listReservationsQuerySchema = z
  .object({
    page: z.coerce.number().int().positive().default(1),
    limit:z.coerce.number().int().positive().max(100).default(20),
    resourceId: z.coerce.number().int().positive().optional(),
    status:z.nativeEnum(ReservationStatus).optional(),
    userId: z.coerce.number().int().positive().optional(),
    from:z.string().datetime({offset:true}).transform((s)=> new Date(s)).optional(),
    to: z.string().datetime({offset:true}).transform((s)=> new Date(s)).optional(),
  }).superRefine((val,ctx)=>{
     if(val.from && val.to && val.from > val.to){
        ctx.addIssue({
            code:"custom",
            path: ["to"],
            message: "'to' must be after or equal to 'from'",
        })
     } 
})

export const cancelParamsSchema = z
  .object({
    id: z.coerce.number().int().positive(),
  })
export type CreateReservationDto = z.infer<typeof createReservationSchema>
export type ListReservationsQueryDto = z.infer<typeof listReservationsQuerySchema>
export type CancelParams=z.infer<typeof cancelParamsSchema>