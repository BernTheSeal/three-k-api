import { CreateParams, CreateResult, RemoveParams, RemoveResult, UpdateParams, UpdateResult } from "./userWord.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { userId, wordId, status, note, isFavorite } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `
    INSERT INTO user_words(user_id, word_id, status, is_favorite, note) 
    values($1, $2, $3, $4, $5)
    RETURNING *;
  `,
    [userId, wordId, status, isFavorite, note],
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

const update = async (params: UpdateParams, tx?: MutateTxOptions) => {
  const { userId, wordId, ...conditions } = params;

  const queryConditions: string[] = [];

  const queryParams: any[] = [userId, wordId];

  const conditionFields = Object.keys(conditions) as (keyof typeof conditions)[];

  for (const f of conditionFields) {
    queryParams.push(conditions[f]);

    const snakeCaseF = f.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    const condition = `${snakeCaseF} = $${queryParams.length}`;
    queryConditions.push(condition);
  }

  const conditionsForSql = queryConditions.join(", ");

  const executor = dbProvider.getExecutor<UpdateResult>(tx?.client);

  const result = await executor(
    `
    UPDATE user_words
    SET
      updated_at = NOW(),
      ${conditionsForSql}
    WHERE user_id = $1 AND word_id = $2
    RETURNING *
  `,
    queryParams,
  );

  return result.rows[0];
};

export const userWordRepo = {
  create,
  remove,
  update,
};
