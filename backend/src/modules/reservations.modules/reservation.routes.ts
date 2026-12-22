import express from 'express'
import { authenticate, reservationController } from '../../container'
import { validate } from '../../shared/validate'
import { cancelParamsSchema, createReservationSchema, listReservationsQuerySchema } from './reservation.schema'

const route = express.Router()

route.post("/",authenticate,validate(createReservationSchema),reservationController.create)
route.get("/",authenticate,validate(listReservationsQuerySchema,"query"),reservationController.list)
route.patch("/:id/cancel",authenticate,validate(cancelParamsSchema,"params"),reservationController.cancelled)
export default route

