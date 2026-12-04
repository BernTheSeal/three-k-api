import { LevelEntity, PosEntity, WordEntity, WordPhoneticEntity } from "@/shared/types/entities";

export type GetAllResult = WordEntity;

export type ListParams = {
  filters: {
    search?: string;
    pos?: Array<PosEntity["pos"]>;
    level?: Array<LevelEntity["level"]>;
  };
  paginate: {
    offset?: number;
    limit?: number;
  };
};
export type ListResult = WordEntity & { pos: Array<PosEntity["pos"]>; level: Array<LevelEntity["level"]>; totalWords: number };

export type FindByWordParams = Pick<WordEntity, "word">;
export type FindByWordResult = WordEntity & Pick<PosEntity, "pos"> & Pick<LevelEntity, "level"> & WordPhoneticEntity;
