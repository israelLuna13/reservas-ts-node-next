
import {PrismaClient} from '@prisma/client'
import bcrypt from 'bcrypt'
const prisma = new PrismaClient()


const SALT_ROUNDS = 10; // el mismo que usa auth.service


async function main(){
    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD

  if(!email || !password) throw new Error("ADMIN_EMAIL AND ADMIN_PASSWORD ARE REQUIRED")

    const passwordHash = await bcrypt.hash(password,SALT_ROUNDS)
    await prisma.user.upsert({
        where:{email},
        update:{},
        create:{name: "root", email, passwordHash, role:"ADMIN"}
    })
    console.log("Admin ready:", email)
}

main()
    .then(async()=>{
        await prisma.$disconnect()
    })
    .catch(async(e)=>{
        console.log(e);
        await prisma.$disconnect()
        process.exit(1)
    })