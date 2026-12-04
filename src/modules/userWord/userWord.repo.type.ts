import { UserWordEntity } from "@/shared/types/entities/userWord.entity";
import { MutateTxOptions } from "@/shared/types/transaction.type";

export type CreateParams = Omit<UserWordEntity, "createdAt" | "updatedAt">;
export type CreateResult = UserWordEntity;

export type RemoveParams = Pick<UserWordEntity, "wordId" | "userId">;
export type RemoveResult = Pick<UserWordEntity, "wordId">;

export type UpdateParams = Partial<Omit<UserWordEntity, "created_at" | "updated_at" | "userId" | "wordId">> &
  Pick<UserWordEntity, "userId" | "wordId">;
export type UpdateResult = Promise<UserWordEntity | undefined>;
