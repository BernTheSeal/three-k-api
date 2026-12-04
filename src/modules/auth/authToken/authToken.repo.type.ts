import { AuthTokenEntity } from "@/shared/types/entities";

export type CreateParams = Pick<AuthTokenEntity, "authAccountId" | "tokenHash" | "tokenType" | "expiresAt">;
export type CreateResult = AuthTokenEntity;

export type FindByTokenParams = Pick<AuthTokenEntity, "tokenHash">;
export type FindByTokenResult = AuthTokenEntity;

export type RevokeParams = Pick<AuthTokenEntity, "authAccountId" | "tokenType">;

export type MarkAsUsedParams = Pick<AuthTokenEntity, "authTokenId">;
