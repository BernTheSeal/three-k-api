import {
  CreateParams,
  CreateResult,
  FindByTokenHashParams,
  FindByTokenHashResult,
  FindByTokenHashWithAuthAccountParams,
  FindByTokenHashWithAuthAccountResult,
  RevokeByFamilyIdParams,
  RevokeByTokenHashParams,
  RevokeByAuthAccountIdParams,
  RevokeByAuthAccountIdExceptFamilyIdParams,
} from "./refreshToken.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { AuthAccountEntity, RefreshTokenEntity } from "@/shared/types/entities";
import { FindTxOptions, MutateTxOptions } from "@/shared/types/transaction.type";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { tokenHash, authAccountId, familyId, expiresAt } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `INSERT INTO refresh_tokens (token_hash, auth_account_id, family_id, expires_at)
        VALUES($1, $2, $3, $4)
        `,
    [tokenHash, authAccountId, familyId, expiresAt],
  );

  return result.rows[0]!;
};

const findByTokenHash = async (params: FindByTokenHashParams, tx?: FindTxOptions) => {
  const { tokenHash } = params;

  const executor = dbProvider.getExecutor<FindByTokenHashResult>(tx?.client);
  const lock = dbProvider.getLock(tx?.lock);

  const response = await executor(
    `
      SELECT * FROM refresh_tokens
      WHERE token_hash = $1
      ${lock}
    `,
    [tokenHash],
  );

  return response.rows[0];
};

const findByTokenHashWithAuthAccount = async (params: FindByTokenHashWithAuthAccountParams, tx?: FindTxOptions) => {
  const { tokenHash } = params;

  const executor = dbProvider.getExecutor<FindByTokenHashWithAuthAccountResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
      SELECT * FROM refresh_tokens rt
      JOIN auth_accounts aa ON rt.auth_account_id = aa.auth_account_id
      WHERE token_hash = $1
      ${lock}
    `,
    [tokenHash],
  );

  return result.rows[0];
};

const revokeByTokenHash = async (params: RevokeByTokenHashParams, tx?: MutateTxOptions) => {
  const { tokenHash, revokedReason } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `UPDATE refresh_tokens
       SET is_revoked = true, revoked_reason = $1, revoked_at = NOW()
       WHERE token_hash = $2`,
    [revokedReason, tokenHash],
  );
};

const revokeByFamilyId = async (params: RevokeByFamilyIdParams, tx?: MutateTxOptions) => {
  const { familyId, revokedReason } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `UPDATE refresh_tokens
       SET is_revoked = true, revoked_reason = $1, revoked_at = NOW()
       WHERE family_id = $2 AND is_revoked = false`,
    [revokedReason, familyId],
  );
};

const revokeByAuthAccountId = async (params: RevokeByAuthAccountIdParams, tx?: MutateTxOptions) => {
  const { authAccountId, revokedReason } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `
      UPDATE refresh_tokens
      SET 
        is_revoked = true, 
        revoked_reason = $1, 
        revoked_at = NOW()
      WHERE auth_account_id = $2 AND is_revoked = false
      `,
    [revokedReason, authAccountId],
  );
};

const revokeByAuthAccountIdExceptFamilyId = async (params: RevokeByAuthAccountIdExceptFamilyIdParams, tx?: MutateTxOptions) => {
  const { familyId, revokedReason, authAccountId } = params;

  const executor = dbProvider.getExecutor(tx?.client);

  await executor(
    `UPDATE refresh_tokens
     SET is_revoked = true, revoked_reason = $2, revoked_at = NOW()
     WHERE auth_account_id = $1 AND 
     is_revoked = false AND
     family_id != $3
     `,
    [authAccountId, revokedReason, familyId],
  );
};

export const refreshTokenRepo = {
  create,
  findByTokenHash,
  findByTokenHashWithAuthAccount,
  revokeByTokenHash,
  revokeByFamilyId,
  revokeByAuthAccountId,
  revokeByAuthAccountIdExceptFamilyId,
};
