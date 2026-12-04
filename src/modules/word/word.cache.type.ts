import { WordEntity, WordPhoneticEntity, PosEntity, LevelEntity } from "@/shared/types/entities";

export type SetInput = {
  key: string;
  value: WordEntity & {
    phonetics: Array<Omit<WordPhoneticEntity, "wordId">>;
    entries: Array<{ pos: PosEntity["pos"]; level: LevelEntity["level"] }>;
  };
};

export type GetInput = { key: string };
export type GetOutput = SetInput["value"];

export type SetAllInput = { keys: Record<string, number> };

export type GetIndexManyInput = { keys: string[] };
export type GetIndexManyOutput = number | null;
