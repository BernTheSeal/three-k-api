import {
  CreateResult,
  CreateParams,
  FindByIdParams,
  FindByIdResult,
  FindByProviderAccountIdParams,
  FindByProviderAccountIdResult,
  FindByEmailParams,
  FindByEmailResult,
  VerifyByIdParams,
  UpdatePasswordParams,
} from "./authAccount.repo.type";

import { dbProvider } from "@/shared/lib/db/";
import { AuthAccountEntity } from "@/shared/types/entities";
import { FindTxOptions, MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { userId, provider, providerAccountId, email, passwordHash, isVerified } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `
      INSERT INTO auth_accounts (user_id, provider, provider_account_id, email, password_hash, is_verified)
      VALUES($1, $2, $3, $4, $5 , $6)
      RETURNING *
      `,
    [userId, provider, providerAccountId, email, passwordHash, isVerified],
  );

  return result.rows[0]!;
};

const findById = async (params: FindByIdParams, tx?: FindTxOptions) => {
  const { authAccountId, provider } = params;

  const executor = dbProvider.getExecutor<FindByIdResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
      SELECT * FROM auth_accounts
      WHERE auth_account_id = $1 AND provider = $2
      ${lock}
    `,
    [authAccountId, provider],
  );

  return result.rows[0];
};

const findByProviderAccountId = async (params: FindByProviderAccountIdParams, tx?: FindTxOptions) => {
  const { providerAccountId, provider } = params;

  const executor = dbProvider.getExecutor<FindByProviderAccountIdResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
      SELECT * FROM auth_accounts
      WHERE provider = $1 AND provider_account_id = $2
      ${lock}
    `,
    [provider, providerAccountId],
  );

  return result.rows[0];
};

const findByEmail = async (params: FindByEmailParams, tx?: FindTxOptions) => {
  const { email, provider } = params;

  const executor = dbProvider.getExecutor<FindByEmailResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
    SELECT * FROM auth_accounts 
    WHERE email = $1 AND provider = $2
    ${lock}
      `,
    [email, provider],
  );

  return result.rows[0];
};

const verifyById = async (params: VerifyByIdParams, tx?: MutateTxOptions) => {
  const { authAccountId } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
        UPDATE auth_accounts
        SET is_verified = true
        WHERE auth_account_id = $1  
    `,
    [authAccountId],
  );
};

const updatePassword = async (params: UpdatePasswordParams, tx?: MutateTxOptions) => {
  const { authAccountId, passwordHash } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
      UPDATE auth_accounts  
      SET password_hash = $1, updated_at = NOW()
      WHERE auth_account_id = $2 AND provider = 'local'
    `,
    [passwordHash, authAccountId],
  );
};

export const authAccountRepo = {
  create,
  findById,
  findByProviderAccountId,
  findByEmail,
  verifyById,
  updatePassword,
};
