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

export type CreateReservationDto = z.infer<typeof createReservationSchema>