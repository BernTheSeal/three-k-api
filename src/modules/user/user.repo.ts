import { CreateParams, CreateResult, FindByIdParams, FindByIdResult } from "./user.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { FindTxOptions, MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { username } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `INSERT INTO users (username)
        VALUES($1)
        RETURNING *
        `,
    [username],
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

export const userRepo = {
  create,
  findById,
};
