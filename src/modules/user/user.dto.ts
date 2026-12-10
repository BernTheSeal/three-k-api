import { UpdateSettingsDto } from "./user.validator";

import { AuthHandler } from "@/shared/types/requestHandler.type";

export type UpdateSettings = AuthHandler<UpdateSettingsDto>;
export type GetSettings = AuthHandler;
