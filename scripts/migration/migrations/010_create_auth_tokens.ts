import { PoolClient } from "pg";

const migration = {
  version: 10,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TYPE auth_tokens_token_type AS ENUM ('verification_email', 'password_reset');

      CREATE TABLE auth_tokens (
        auth_token_id SERIAL NOT NULL,
        auth_account_id INTEGER NOT NULL,
        token_hash TEXT NOT NULL UNIQUE,
        token_type auth_tokens_token_type NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        used_at TIMESTAMPTZ DEFAULT NULL,
        revoked_at TIMESTAMPTZ DEFAULT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),

        CONSTRAINT pk_auth_tokens PRIMARY KEY (auth_token_id),
        CONSTRAINT fk_auth_tokens_auth_account 
          FOREIGN KEY (auth_account_id) REFERENCES auth_accounts(auth_account_id) ON DELETE CASCADE
      );

      CREATE UNIQUE INDEX idx_one_active_token 
        ON auth_tokens(auth_account_id, token_type) 
        WHERE used_at IS NULL AND revoked_at IS NULL;
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE auth_tokens;
      DROP TYPE auth_tokens_token_type;
    `);
  },
};

export default migration;
