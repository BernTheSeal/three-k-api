import express from "express";

import { removeSchema, upsertSchema } from "./sentenceReaction.validator";
import { authenticate, validate } from "@/shared/middlewares";
import { sentenceReactionController } from "./sentenceReaction.controller";

const sentenceReactionRouter = express.Router();

sentenceReactionRouter.post("/:sentenceId/reactions", authenticate, validate(upsertSchema), sentenceReactionController.create);

sentenceReactionRouter.delete("/:sentenceId/reactions", authenticate, validate(removeSchema), sentenceReactionController.remove);

export { sentenceReactionRouter };
