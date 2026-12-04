import { CreateParams, CreateResult, FindByTokenParams, MarkAsUsedParams, RevokeParams } from "./authToken.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { AuthTokenEntity } from "@/shared/types/entities";
import { FindTxOptions, MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { authAccountId, tokenHash, tokenType, expiresAt } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `
        INSERT INTO auth_tokens (auth_account_id, token_hash , token_type, expires_at)
        VALUES($1, $2, $3, $4)  
        RETURNING *
      `,
    [authAccountId, tokenHash, tokenType, expiresAt],
  );

  return result.rows[0]!;
};

const findByToken = async (params: FindByTokenParams, tx?: FindTxOptions) => {
  const { tokenHash } = params;

  const executor = dbProvider.getExecutor<AuthTokenEntity>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    ` 
      SELECT * FROM auth_tokens
      WHERE token_hash = $1
      ${lock} `,
    [tokenHash],
  );

  return result.rows[0];
};

const revoke = async (params: RevokeParams, tx?: MutateTxOptions) => {
  const { authAccountId, tokenType } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
        UPDATE auth_tokens
          SET revoked_at = NOW()
          WHERE 
          auth_account_id = $1 AND 
          token_type = $2 AND
          used_at IS NULL AND 
          revoked_at IS NULL
      `,
    [authAccountId, tokenType],
  );
};

const markAsUsed = async (params: MarkAsUsedParams, tx?: MutateTxOptions) => {
  const { authTokenId } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
        UPDATE auth_tokens 
        SET used_at = NOW()
        WHERE 
        auth_token_id = $1 AND 
        used_at IS NULL AND 
        revoked_at IS NULL

    `,
    [authTokenId],
  );
};

export const authTokenRepo = {
  create,
  findByToken,
  revoke,
  markAsUsed,
};
