import { SentenceEntity, SentenceWordEntity, WordEntity, PosEntity, UserEntity } from "@/shared/types/entities";

export type CreateParams = Pick<SentenceEntity, "userId">;
export type CreateResult = SentenceEntity;

export type ListParams = {
  paginate: { cursor?: number; limit: number };
  by: {
    userIds: SentenceEntity["userId"][];
    wordIds: NonNullable<SentenceWordEntity["wordId"]>[];
  };
};
export type ListResult = SentenceEntity & {
  words: Array<Omit<SentenceWordEntity, "sentenceId"> & Pick<WordEntity, "word"> & Pick<PosEntity, "pos">>;
};

export type RemoveParams = Pick<SentenceEntity, "userId" | "sentenceId">;
export type RemoveResult = SentenceEntity;
