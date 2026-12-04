import { PosEntity, LevelEntity, WordEntity, WordPhoneticEntity } from "@/shared/types/entities";

export type ListInput = {
  filters: {
    search?: string;
    pos?: Array<PosEntity["pos"]>;
    level?: Array<LevelEntity["level"]>;
  };
  paginate?: {
    offset?: number;
    limit?: number;
  };
};
export type ListOutput = {
  paginate: {
    nextOffset: number;
    hasMore: boolean;
  };
  total: number;
  words: Array<
    WordEntity & {
      pos: Array<PosEntity["pos"]>;
      level: Array<LevelEntity["level"]>;
    }
  >;
};

export type FindByWordInput = Pick<WordEntity, "word">;
export type FindByWordOutput = WordEntity & {
  phonetics: Array<Omit<WordPhoneticEntity, "wordId">>;
  entries: Array<{
    pos: PosEntity["pos"];
    level: LevelEntity["level"];
  }>;
};

export type FindByWordWithSensesInput = Pick<WordEntity, "word">;
export type FindByWordWithSensesOutput = WordEntity & {
  phonetics: Array<Omit<WordPhoneticEntity, "wordId">>;
  entries: Array<{
    pos: PosEntity["pos"];
    level: LevelEntity["level"];
    senses: Array<{
      definition: string;
      examples: string[];
    }>;
  }>;
};

export type GetWordIdsFromCacheInput = {
  words: Array<WordEntity["word"]>;
};
export type GetWordIdsFromCacheOutput = number | null;
