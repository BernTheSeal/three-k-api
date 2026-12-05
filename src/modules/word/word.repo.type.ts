import { LevelEntity, PosEntity, UserWordEntity, WordEntity, WordPhoneticEntity } from "@/shared/types/entities";

export type GetAllResult = WordEntity;

export type ListParams = {
  filters: {
    search?: string;
    pos: Array<PosEntity["pos"]>;
    level: Array<LevelEntity["level"]>;
    status?: UserWordEntity["status"];
  };
  paginate: {
    limit: number;
    offset: number;
  };
  userId: number;
};
export type ListResult = WordEntity & {
  userWord: Pick<UserWordEntity, "status" | "isFavorite"> | null;
  pos: Array<PosEntity["pos"]>;
  level: Array<LevelEntity["level"]>;
  total: number;
};

export type FindByWordParams = Pick<WordEntity, "word">;
export type FindByWordResult = {
  wordId: WordEntity["wordId"];
  word: WordEntity["word"];
  entries: Array<{ pos: PosEntity["pos"]; level: LevelEntity["level"] }>;
  phonetics: Array<Omit<WordPhoneticEntity, "wordId">>;
};
