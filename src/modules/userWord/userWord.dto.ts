import { RemoveDto, UpsertDto } from "./userWord.validator";
import { AuthHandler } from "@/shared/types/requestHandler.type";

export type Upsert = AuthHandler<UpsertDto>;
export type Remove = AuthHandler<RemoveDto>;
