import { UserEntity } from "@/shared/types/entities";

export type CreateParams = Pick<UserEntity, "username" | "isActive">;
export type CreateResult = UserEntity;

export type FindByIdParams = Pick<UserEntity, "userId">;
export type FindByIdResult = UserEntity;

export type ActivateByIdParams = Pick<UserEntity, "userId">;
