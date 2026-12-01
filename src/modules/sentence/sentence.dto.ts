import { CreateDto, RemoveDto, ListDto } from "./sentence.validator";
import { AuthHandler, PublicHandler } from "@/shared/types/requestHandler.type";

export type Create = AuthHandler<CreateDto>;
export type List = PublicHandler<ListDto>;
export type Remove = AuthHandler<RemoveDto>;
