import { CreateParams, GetParams, GetResult, UpdateParams, UpdateResult } from "./userSetting.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { userId, isSentencesPublic } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
    INSERT INTO user_settings (user_id, is_sentences_public)
    VALUES($1, $2)
  `,
    [userId, isSentencesPublic],
  );
};

const get = async (params: GetParams) => {
  const { userId } = params;

  const executor = dbProvider.getExecutor<GetResult>();

  const result = await executor(
    `
    SELECT * FROM user_settings
    WHERE user_id = $1
    `,
    [userId],
  );

  return result.rows[0];
};

const update = async (params: UpdateParams) => {
  const { userId, isSentencesPublic } = params;

  const executor = dbProvider.getExecutor<UpdateResult>();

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

export const userSettingRepo = {
  create,
  get,
  update,
};
