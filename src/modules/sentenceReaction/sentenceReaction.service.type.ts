import { SentenceReaction } from "@/shared/types/entities";

export type CreateInput = Pick<SentenceReaction, "userId" | "sentenceId" | "status">;

export type RemoveInput = Pick<SentenceReaction, "userId" | "sentenceId">;
