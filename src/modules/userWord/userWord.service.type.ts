import { UserWordEntity } from "@/shared/types/entities";

export type UpsertInput = Pick<UserWordEntity, "userId" | "wordId"> &
  Partial<Omit<UserWordEntity, "userId" | "wordId" | "createdAt" | "updatedAt">>;
export type UpsertOutput = UserWordEntity;

export type RemoveInput = Pick<UserWordEntity, "userId" | "wordId">;
export type RemoveOutput = Pick<UserWordEntity, "wordId">;
