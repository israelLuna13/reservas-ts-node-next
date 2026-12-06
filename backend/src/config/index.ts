import "dotenv/config"
import {z} from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  JWT_EXPIRES_IN: z
  .string()
  .regex(/^\d+[smhd]$/, "Use a format like 15m, 1h or 7d")
  .default("1h"),
  PORT: z.coerce.number().int().positive().default(4000),
});

function loadConfig(){
    const result = envSchema.safeParse(process.env);

if (!result.success) {
     console.error("Invalid environment variables:");
    for(const issue of result.error.issues)
    {
         console.error(`- ${issue.path.join(".")}: ${issue.message}`);
    }
    process.exit(1)
}
return result.data
}


export const config = loadConfig()