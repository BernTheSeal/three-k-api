import { SentenceEntity } from "./sentence.entity";
import { UserEntity } from "./user.entity";

export const SENTENCE_REACTION_STATUS = ["like", "dislike"] as const;

type SentenceReactionStatus = (typeof SENTENCE_REACTION_STATUS)[number];

export type SentenceReaction = {
  sentenceId: SentenceEntity["sentenceId"];
  userId: UserEntity["userId"];
  status: SentenceReactionStatus;
  createdAt: Date;
  updatedAt: Date;
};
