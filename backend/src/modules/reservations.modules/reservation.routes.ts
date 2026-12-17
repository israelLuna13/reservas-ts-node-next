import express from 'express'
import { authenticate, reservationController } from '../../container'
import { validate } from '../../shared/validate'
import { createReservationSchema } from './reservation.schema'

const route = express.Router()

route.post("/",authenticate,validate(createReservationSchema),reservationController.create)
export default route