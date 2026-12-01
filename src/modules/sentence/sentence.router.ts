import express from "express";

import { createSchema, ListSchema, removeSchema } from "./sentence.validator";
import { sentenceController } from "./sentence.controller";

import { authenticate, validate } from "@/shared/middlewares";

const sentenceRouter = express.Router();

sentenceRouter.post("/", authenticate, validate(createSchema), sentenceController.create);
sentenceRouter.get("/", validate(ListSchema), sentenceController.list);
sentenceRouter.delete("/:sentenceId", authenticate, validate(removeSchema), sentenceController.remove);

export { sentenceRouter };
