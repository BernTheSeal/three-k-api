import { CreateParams } from "./userSetting.repo.type";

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

export const userSettingRepo = {
  create,
};
