import express from "express";

import { validate } from "../../shared/validate";
import { ResourceRepository } from "./resource.repository";
import { ResourceService } from "./resource.service";
import { ResourceController } from "./resource.controller";
import { createResourceSchema, idParamsSchema } from "./resource.schema";

const route = express.Router();
const repo = new ResourceRepository();
const service = new ResourceService(repo);
const controller = new ResourceController(service);

route.get("/", controller.getAll);
route.get("/:id", validate(idParamsSchema,"params"),controller.getById);
route.post(
  "/",
  validate(createResourceSchema),
  controller.create,
);
export default route;
