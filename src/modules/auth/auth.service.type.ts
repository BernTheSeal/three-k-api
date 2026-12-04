import { Profile } from "passport-google-oauth20";
import { AuthAccountEntity, RefreshTokenEntity, UserEntity } from "@/shared/types/entities";

export type RegisterInput = Pick<AuthAccountEntity, "email"> & Pick<UserEntity, "username"> & { password: string };
export type RegisterOutput = {
  user: UserEntity;
  authAccount: Omit<AuthAccountEntity, "passwordHash">;
  accessToken: string;
  refreshToken: string;
};

export type LoginInput = Pick<AuthAccountEntity, "email"> & { password: string };
export type LoginOutput = {
  user: UserEntity;
  authAccount: Omit<AuthAccountEntity, "passwordHash">;
  accessToken: string;
  refreshToken: string;
};

export type LoginGoogleInput = { userGoogle: Profile };
export type LoginGoogleOutput = {
  user: UserEntity;
  authAccount: Omit<AuthAccountEntity, "passwordHash">;
  accessToken: string;
  refreshToken: string;
};

export type RefreshInput = { cookie?: string };
export type RefreshOutput = { accessToken: string; refreshToken: string };

export type LogoutInput = { cookie?: string };
export type LogoutOutput = { isAlreadyLoggedOut: boolean };

export type RequestEmailVerificationInput = Pick<AuthAccountEntity, "authAccountId">;

export type VerifyEmailInput = { token: string };

export type ChangePasswordInput = {
  familyId: RefreshTokenEntity["familyId"];
  authAccountId: AuthAccountEntity["authAccountId"];
  currentPassword: string;
  newPassword: string;
  newPasswordConfirm: string;
};

export type ForgotPasswordInput = Pick<AuthAccountEntity, "email">;

export type ResetPasswordInput = { token: string; newPassword: string; newPasswordConfirm: string };
