import {z} from "zod"
export const registerSchema = z.object({
    name:z.string().trim().min(1,"Name is required"),
    email:z.string().trim().toLowerCase().email("Invalid email"),
    password:z.string().min(8,"Password must be at least 8 characters").max(72,"Password must be at most 72 characters")
})

export const loginShema=z.object({
    email:z.string().trim().toLowerCase().email("Invalid email"),
    password:z.string().min(1)
})

export  type CreateUserData = {
  name: string;
  email: string;
  passwordHash: string;
};
export type RegisterDto= z.infer<typeof registerSchema>;
export type LoginDto= z.infer<typeof loginShema>;