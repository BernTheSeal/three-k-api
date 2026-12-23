import { SentenceEntity, UserWordEntity } from "@/shared/types/entities";
import { Feed } from "./feed.type";

export type ListParams = {
  userId: SentenceEntity["userId"];
  cursor?: number;
  limit: number;
  status?: UserWordEntity["status"];
};

export type ListResult = Feed;
