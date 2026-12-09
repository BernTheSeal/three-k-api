import express from "express";

import { userWordController } from "./userWord.controller";
import { removeSchema, upsertSchema } from "./userWord.validator";

import { validate, authenticate } from "@/shared/middlewares";

const userWordRouter = express.Router();

userWordRouter.put("/me/words/:wordId", authenticate, validate(upsertSchema), userWordController.upsert);
userWordRouter.delete("/me/words/:wordId", authenticate, validate(removeSchema), userWordController.remove);

export { userWordRouter };
