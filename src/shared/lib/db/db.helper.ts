import { DatabaseError } from "pg";
import { ConflictError, InternalServerError, NotFoundError } from "@/shared/errors";

const errorMapper = (error: DatabaseError): ConflictError | InternalServerError | NotFoundError => {
  if (error.code === "23505" || error.code === "23503") {
    switch (error.constraint) {
      case "uq_users_username":
        return new ConflictError({ message: "Username already exists!", code: "USERNAME_ALREADY_EXISTS" });

      case "idx_one_active_token":
        return new ConflictError({ message: "token is already active!", code: "TOKEN_ALREADY_ACTIVE" });

      case "uq_auth_accounts_provider_account_provider":
        return new ConflictError({ message: "Account already exists!", code: "ACCOUNT_ALREADY_EXISTS" });

      case "uq_auth_accounts_user_provider":
        return new ConflictError({ message: "Provider already linked!", code: "PROVIDER_ALREADY_LINKED" });

      case "uq_auth_accounts_email_provider":
        return new ConflictError({ message: "Email already linked to another account.", code: "EMAIL_ALREADY_LINKED" });

      case "pk_user_words":
        return new ConflictError({ message: "Word already saved", code: "USER_WORD_ALREADY_EXISTS" });

      case "fk_user_words_user":
        return new NotFoundError({ message: "User not found", code: "USER_NOT_FOUND" });

      case "fk_user_words_word":
        return new NotFoundError({ message: "Word not found", code: "WORD_NOT_FOUND" });

      case "fk_sentence_reactions_sentence":
        return new NotFoundError({ message: "Sentence not found", code: "SENTENCE_NOT_FOUND" });

      default:
        return new InternalServerError({
          message: `Unmapped constraint => ${error.constraint}`,
          code: "UNMAPPED_DB_CONSTRAINT",
          cause: error,
        });
    }
  }

  if (error.code === "22P02") {
    return new InternalServerError({
      message: "Invalid data reached the database layer — validation likely bypassed.",
      code: "DB_TYPE_MISMATCH",
      cause: error,
    });
  }

  return new InternalServerError({
    message: `Unmapped database error => ${error.message}`,
    code: "UNMAPPED_DB_ERROR",
    cause: error,
  });
};

const convertCamelCase = (key: string) => {
  return key.replace(/_+([a-zA-Z0-9])/g, (_, char: string) => char.toUpperCase());
};

const toCamelCase = <T>(value: unknown): T => {
  if (Array.isArray(value)) {
    return value.map(toCamelCase) as T;
  }

  if (typeof value === "object" && value !== null && value.constructor === Object) {
    const result: Record<string, unknown> = {};

    for (const [key, val] of Object.entries(value)) {
      result[convertCamelCase(key)] = toCamelCase(val);
    }

    return result as T;
  }

  return value as T;
};

export const dbHelper = {
  errorMapper,
  toCamelCase,
};
