import {
  ActivateByIdParams,
  CreateParams,
  CreateResult,
  FindByIdParams,
  FindByIdResult,
  GetSettingResult,
  GetSettingsParams,
  UpdateSettingsParams,
  UpdateSettingsResult,
} from "./user.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { FindTxOptions, MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { username, isActive } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `INSERT INTO users (username , is_active)
        VALUES($1, $2)
        RETURNING *
        `,
    [username, isActive],
  );

  return result.rows[0]!;
};

const findById = async (params: FindByIdParams, tx?: FindTxOptions) => {
  const { userId } = params;

  const executor = dbProvider.getExecutor<FindByIdResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
      SELECT * FROM users
      WHERE user_id = $1
      ${lock}
    `,
    [userId],
  );

  return result.rows[0];
};

const activateById = async (params: ActivateByIdParams, tx?: MutateTxOptions) => {
  const { userId } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
      UPDATE users
      SET is_active = true, updated_at = NOW()
      WHERE user_id = $1
      `,
    [userId],
  );
};

const getSettings = async (params: GetSettingsParams) => {
  const { userId } = params;

  const executor = dbProvider.getExecutor<GetSettingResult>();

  const result = await executor(
    `
    SELECT * FROM user_settings
    WHERE user_id = $1
    `,
    [userId],
  );

  return result.rows[0];
};

const updateSettings = async (params: UpdateSettingsParams) => {
  const { userId, isSentencesPublic } = params;

  const executor = dbProvider.getExecutor<UpdateSettingsResult>();

  const result = await executor(
    `
      UPDATE user_settings
      SET
        is_sentences_public = COALESCE($2, is_sentences_public),
        updated_at = NOW()
      WHERE user_id = $1
      RETURNING *;
    `,
    [userId, isSentencesPublic],
  );

  return result.rows[0]!;
};

export const userRepo = {
  create,
  findById,
  activateById,
  getSettings,
  updateSettings,
};
