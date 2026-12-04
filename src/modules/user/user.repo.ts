import { ActivateByIdParams, CreateParams, CreateResult, FindByIdParams, FindByIdResult } from "./user.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { UserEntity } from "@/shared/types/entities";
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

export const userRepo = {
  create,
  findById,
  activateById,
};
