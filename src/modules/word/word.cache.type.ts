import { WordEntity, WordPhoneticEntity, PosEntity, LevelEntity } from "@/shared/types/entities";

export type SetInput = {
  key: string;
  value: {
    wordId: WordEntity["wordId"];
    word: WordEntity["word"];
    entries: Array<{ pos: PosEntity["pos"]; level: LevelEntity["level"] }>;
    phonetics: Array<Omit<WordPhoneticEntity, "wordId">>;
  };
};

export type GetInput = { key: string };
export type GetOutput = SetInput["value"];

export type SetAllInput = { keys: Record<string, number> };

export type GetIndexManyInput = { keys: string[] };
export type GetIndexManyOutput = number | null;
