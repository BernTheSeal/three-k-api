import { UserEntity, UserSettingEntitiy } from "@/shared/types/entities";

export type CreateInput = Pick<UserEntity, "username" | "isActive">;
export type CreateOutput = UserEntity;

export type GetSettingsInput = Pick<UserSettingEntitiy, "userId">;
export type GetSettingsOutput = UserSettingEntitiy;

export type UpdateSettingsInput = Pick<UserSettingEntitiy, "userId"> & Partial<Omit<UserSettingEntitiy, "userId">>;
export type UpdateSettingsOutput = UserSettingEntitiy;
