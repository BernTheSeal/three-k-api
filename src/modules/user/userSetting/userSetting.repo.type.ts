import { UserSettingEntitiy } from "@/shared/types/entities";

export type CreateParams = UserSettingEntitiy;

export type GetParams = Pick<UserSettingEntitiy, "userId">;
export type GetResult = UserSettingEntitiy;

export type UpdateParams = Pick<UserSettingEntitiy, "userId"> & Partial<Omit<UserSettingEntitiy, "userId">>;
export type UpdateResult = UserSettingEntitiy;
