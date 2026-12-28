import { SentenceReaction } from "@/shared/types/entities";

export type UpsertParams = Pick<SentenceReaction, "userId" | "sentenceId" | "status">;

export type RemoveParams = Pick<SentenceReaction, "userId" | "sentenceId">;
