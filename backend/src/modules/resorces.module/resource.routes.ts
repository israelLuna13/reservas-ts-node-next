import express from "express";
import { validate } from "../../shared/validate";
import { createResourceSchema, idParamsSchema } from "./resource.schema";
import { requireRole } from "../../shared/validateRole";

import { resourceController, authenticate } from "../../container";
import { Role } from "@prisma/client";
const route = express.Router()
route.get("/", resourceController.getAll);
route.get("/:id", validate(idParamsSchema,"params"),resourceController.getById);
route.post(
  "/",
  authenticate,
  requireRole(Role.ADMIN),
  validate(createResourceSchema),
  resourceController.create,
);
export default route;
