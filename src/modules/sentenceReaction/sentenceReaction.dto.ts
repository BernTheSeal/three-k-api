import { AuthHandler } from "@/shared/types/requestHandler.type";
import { RemoveDto, UpsertDto } from "./sentenceReaction.validator";

export type Create = AuthHandler<UpsertDto>;
export type Remove = AuthHandler<RemoveDto>;
