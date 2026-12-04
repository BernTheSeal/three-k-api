import { AuthAccountEntity, LocalAuthAccount } from "@/shared/types/entities";

export type CreateParams = Omit<AuthAccountEntity, "authAccountId" | "createdAt" | "updatedAt">;
export type CreateResult = AuthAccountEntity;

export type FindByIdParams = Pick<AuthAccountEntity, "authAccountId" | "provider">;
export type FindByIdResult = AuthAccountEntity;

export type FindByProviderAccountIdParams = Pick<AuthAccountEntity, "providerAccountId" | "provider">;
export type FindByProviderAccountIdResult = AuthAccountEntity;

export type FindByEmailParams = Pick<AuthAccountEntity, "email" | "provider">;
export type FindByEmailResult = AuthAccountEntity;

export type VerifyByIdParams = Pick<AuthAccountEntity, "authAccountId">;

export type UpdatePasswordParams = Pick<LocalAuthAccount, "authAccountId" | "passwordHash">;
