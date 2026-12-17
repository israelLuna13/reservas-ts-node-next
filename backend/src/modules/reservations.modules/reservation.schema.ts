import {z} from 'zod'

export const createReservationSchema= z.object({
    resourceId: z.number().int().positive(),
    startsAt:z.string().datetime({offset:true}).transform((s)=> new Date(s)),
    endsAt:z.string().datetime({offset:true}).transform((s)=> new Date(s)),

})

export type CreateReservationDto = z.infer<typeof createReservationSchema>