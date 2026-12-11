import { RemoveParams, RemoveResult, UpsertParams, UpsertResult } from "./userWord.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { MutateTxOptions } from "@/shared/types/transaction.type";

const upsert = async (params: UpsertParams, tx?: MutateTxOptions) => {
  const { userId, wordId, status } = params;

  const executor = dbProvider.getExecutor<UpsertResult>();

  const result = await executor(
    `
    INSERT INTO user_words (user_Id, word_id, status)
    VALUES ($1, $2 , COALESCE($3::user_words_status, 'learning'))
    ON CONFLICT (user_id, word_id)
    DO UPDATE SET
      status = COALESCE($3::user_words_status, user_words.status),
      updated_at = NOW()
    RETURNING *
  `,
    [userId, wordId, status],
  );

  return result.rows[0]!;
};

const remove = async (params: RemoveParams, tx?: MutateTxOptions) => {
  const { wordId, userId } = params;

  const executor = dbProvider.getExecutor<RemoveResult>(tx?.client);

  const result = await executor(
    `
    DELETE FROM user_words 
    WHERE user_id = $1 AND word_id = $2 
    RETURNING word_id
  `,
    [userId, wordId],
  );

  return result.rows[0];
};

export const userWordRepo = {
  upsert,
  remove,
};
