import express from 'express'
import { authenticate, reservationController } from '../../container'
import { validate } from '../../shared/validate'
import { createReservationSchema, listReservationsQuerySchema } from './reservation.schema'

const route = express.Router()

route.post("/",authenticate,validate(createReservationSchema),reservationController.create)
route.get("/",authenticate,validate(listReservationsQuerySchema,"query"),reservationController.list)
export default route

