import express from "express";
import { userController } from "./user.controller";
import { updateSettingsSchema } from "./user.validator";
import { authenticate, validate } from "@/shared/middlewares";

const userRouter = express.Router();

userRouter.patch("/me/settings", authenticate, validate(updateSettingsSchema), userController.updateSettings);
userRouter.get("/me/settings", authenticate, userController.getSettings);

export { userRouter };
