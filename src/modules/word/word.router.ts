import { Router } from "express";

import { listSchema, getSchema } from "./word.validator";
import { wordController } from "./word.controller";

import { validate, authenticate } from "@/shared/middlewares";

const wordRouter = Router();

wordRouter.get("/", authenticate, validate(listSchema), wordController.list);
wordRouter.get("/:word", authenticate, validate(getSchema), wordController.getByWord);

export { wordRouter };
