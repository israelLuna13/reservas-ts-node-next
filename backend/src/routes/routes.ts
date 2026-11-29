import express from 'express'
import { primsa } from '../lib/prisma'

const route = express.Router()
route.get('/health', async (req,res)=>{
    const data =  await primsa.user.findMany()
    res.status(200).json({data:data})
})
export default route;