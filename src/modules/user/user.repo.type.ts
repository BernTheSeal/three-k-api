import { UserEntity, UserSettingEntitiy } from "@/shared/types/entities";

export type CreateParams = Pick<UserEntity, "username" | "isActive">;
export type CreateResult = UserEntity;

export type FindByIdParams = Pick<UserEntity, "userId">;
export type FindByIdResult = UserEntity;

export type ActivateByIdParams = Pick<UserEntity, "userId">;

export type GetSettingsParams = Pick<UserSettingEntitiy, "userId">;
export type GetSettingResult = UserSettingEntitiy;

export type UpdateSettingsParams = Pick<UserSettingEntitiy, "userId"> & Partial<Omit<UserSettingEntitiy, "userId">>;
export type UpdateSettingsResult = UserSettingEntitiy;
