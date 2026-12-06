import z from "zod"

export const createResourceSchema = z.object({ 
  name:z.string().trim(),
  description:z.string().trim(),
  capacity:z.number().int().positive("Capicity must be greater than 0"),
  isActive: z.boolean().optional()
})

export const idParamsSchema = z.object({ 
  id:z.coerce.number().int().positive()
})
export type CreateResourceDto = z.infer<typeof createResourceSchema>