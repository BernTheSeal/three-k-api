import { SentenceEntity, UserWordEntity } from "@/shared/types/entities";
import { Feed } from "./feed.type";

export type ListInput = {
  userId: SentenceEntity["userId"];
  cursor?: number;
  limit: number;
  status?: UserWordEntity["status"];
};

export type ListOutput = {
  nextCursor: number | null;
  feed: Feed[];
};
