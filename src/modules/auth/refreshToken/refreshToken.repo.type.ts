import { AuthAccountEntity, RefreshTokenEntity } from "@/shared/types/entities";

export type CreateParams = Pick<RefreshTokenEntity, "tokenHash" | "authAccountId" | "familyId" | "expiresAt">;
export type CreateResult = RefreshTokenEntity;

export type FindByTokenHashParams = Pick<RefreshTokenEntity, "tokenHash">;
export type FindByTokenHashResult = RefreshTokenEntity;

export type FindByTokenHashWithAuthAccountParams = Pick<RefreshTokenEntity, "tokenHash">;
export type FindByTokenHashWithAuthAccountResult = RefreshTokenEntity & AuthAccountEntity;

export type RevokeByTokenHashParams = Pick<RefreshTokenEntity, "tokenHash"> & {
  revokedReason: Exclude<RefreshTokenEntity["revokedReason"], null>;
};

export type RevokeByFamilyIdParams = Pick<RefreshTokenEntity, "familyId"> & {
  revokedReason: Exclude<RefreshTokenEntity["revokedReason"], null>;
};

export type RevokeByAuthAccountIdParams = Pick<RefreshTokenEntity, "authAccountId"> & {
  revokedReason: Exclude<RefreshTokenEntity["revokedReason"], null>;
};

export type RevokeByAuthAccountIdExceptFamilyIdParams = Pick<RefreshTokenEntity, "authAccountId" | "familyId"> & {
  revokedReason: Exclude<RefreshTokenEntity["revokedReason"], null>;
};
