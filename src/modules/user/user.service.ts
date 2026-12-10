import { userRepo } from "./user.repo";
import { userSettingRepo } from "./userSetting/userSetting.repo";
import {
  CreateInput,
  CreateOutput,
  GetSettingsInput,
  GetSettingsOutput,
  UpdateSettingsInput,
  UpdateSettingsOutput,
} from "./user.service.type";

import { RequireMutateTxOptions } from "@/shared/types/transaction.type";

import { InternalServerError } from "@/shared/errors";

const create = async (input: CreateInput, tx: RequireMutateTxOptions): Promise<CreateOutput> => {
  const { username, isActive } = input;

  const user = await userRepo.create({ username, isActive }, tx);
  await userSettingRepo.create({ userId: user.userId, isSentencesPublic: true }, tx);

  return user;
};

const getSettings = async (input: GetSettingsInput): Promise<GetSettingsOutput> => {
  const { userId } = input;

  const settings = await userRepo.getSettings({ userId });

  if (!settings) {
    throw new InternalServerError({
      message: `User settings row missing for userId=${userId}; it should be created at registration.`,
      code: "USER_SETTINGS_MISSING",
    });
  }

  return settings;
};

const updateSettings = async (input: UpdateSettingsInput): Promise<UpdateSettingsOutput> => {
  const { userId, ...changes } = input;

  const hasChanges = Object.values(changes).some((v) => v !== undefined);

  if (!hasChanges) {
    throw new InternalServerError({
      message: "updateSettings called without any field to change; request validation should have rejected this.",
      code: "USER_SETTINGS_EMPTY_UPDATE",
    });
  }

  const updatedSettings = await userRepo.updateSettings({ userId, isSentencesPublic: changes.isSentencesPublic });

  return updatedSettings;
};

export const userService = {
  create,
  getSettings,
  updateSettings,
};
