import { UserWordEntity } from "@/shared/types/entities/userWord.entity";

export type UpsertParams = Pick<UserWordEntity, "userId" | "wordId"> &
  Partial<Omit<UserWordEntity, "userId" | "wordId" | "createdAt" | "updatedAt">>;
export type UpsertResult = UserWordEntity;

export type RemoveParams = Pick<UserWordEntity, "wordId" | "userId">;
export type RemoveResult = Pick<UserWordEntity, "wordId">;
