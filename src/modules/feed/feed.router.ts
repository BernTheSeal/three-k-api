import express from "express";
import { feedController } from "./feed.controller";
import { authenticate, validate } from "@/shared/middlewares";

import { feedSchema } from "./feed.validator";

const feedRouter = express.Router();

feedRouter.get("/discover", authenticate, validate(feedSchema), feedController.discover);
feedRouter.get("/me", authenticate, validate(feedSchema), feedController.me);

export { feedRouter };
