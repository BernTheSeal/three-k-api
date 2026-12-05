import { GetDto, ListDto } from "@/modules/word/word.validator";
import { AuthHandler } from "@/shared/types/requestHandler.type";

export type List = AuthHandler<ListDto>;
export type GetByWord = AuthHandler<GetDto>;
