import { UserWordEntity } from "@/shared/types/entities";

export type CreateInput = Omit<UserWordEntity, "createdAt" | "updatedAt">;
export type CreateOutput = UserWordEntity;

export type RemoveInput = Pick<UserWordEntity, "userId" | "wordId">;
export type RemoveOutput = Pick<UserWordEntity, "wordId">;

export type UpdateInput = Partial<Omit<UserWordEntity, "created_at" | "updated_at" | "userId" | "wordId">> &
  Pick<UserWordEntity, "userId" | "wordId">;
export type UpdateOutput = UserWordEntity;
