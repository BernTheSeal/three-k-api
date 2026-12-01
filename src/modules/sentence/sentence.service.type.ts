import { PosEntity, SentenceEntity, SentenceWordEntity, UserEntity, WordEntity } from "@/shared/types/entities";

type WordsEnriched = Omit<SentenceWordEntity, "sentenceId"> & { word: WordEntity["word"] | null; pos: PosEntity["pos"] };

export type CreateInput = Pick<UserEntity, "userId"> & { sentence: string };
export type CreateOutput = {
  sentence: SentenceEntity;
  words: Array<WordsEnriched>;
};

export type ListInput = {
  paginate: {
    cursor?: number;
    limit: number;
  };
  by: {
    userIds: number[];
    wordIds: number[];
  };
};
export type ListOutput = {
  nextCursor: number | null;
  sentences: Array<SentenceEntity & { words: Array<WordsEnriched> }>;
};

export type RemoveInput = Pick<SentenceEntity, "userId" | "sentenceId">;
