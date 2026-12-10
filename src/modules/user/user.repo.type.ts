import { UserEntity, UserSettingEntitiy } from "@/shared/types/entities";

export type CreateParams = Pick<UserEntity, "username">;
export type CreateResult = UserEntity;

export type FindByIdParams = Pick<UserEntity, "userId">;
export type FindByIdResult = UserEntity;
