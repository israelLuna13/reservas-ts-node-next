import {z} from "zod"
export const registerSchema = z.object({
    name:z.string().trim().min(1,"Name is required"),
    email:z.string().trim().toLowerCase().email("Invalid email"),
    password:z.string().min(8,"Password must be at least 8 characters").max(72,"Password must be at most 72 characters")
    .refine((v)=> Buffer.byteLength(v,"utf-8") <= 72,"Password is too long")
})


export const loginShema=z.object({
    email:z.string().trim().toLowerCase().email("Invalid email"),
    password:z.string().min(1)
})
export const  PayloadSchema=z.object({
     sub:z.coerce.number().int().positive()
})
export  type CreateUserData = {
  name: string;
  email: string;
  passwordHash: string;
};
export type RegisterDto= z.infer<typeof registerSchema>;
export type LoginDto= z.infer<typeof loginShema>;
export type Payload= z.infer<typeof PayloadSchema>;
