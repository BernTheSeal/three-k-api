import { PoolClient } from "pg";

const migration = {
  version: 9,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TYPE refresh_tokens_revoked_reason AS ENUM (
        'refresh', 
        'suspect', 
        'logout',
        'expired', 
        'password_change'
      );

      CREATE TABLE IF NOT EXISTS refresh_tokens (
        token_hash VARCHAR(255) NOT NULL,
        auth_account_id INTEGER NOT NULL,
        family_id VARCHAR NOT NULL,
        is_revoked BOOLEAN NOT NULL DEFAULT FALSE,
        revoked_reason refresh_tokens_revoked_reason,
        revoked_at TIMESTAMPTZ,
        expires_at TIMESTAMPTZ NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_refresh_tokens PRIMARY KEY (token_hash),
        CONSTRAINT fk_refresh_tokens_auth_account
          FOREIGN KEY (auth_account_id) REFERENCES auth_accounts(auth_account_id) ON DELETE CASCADE
      );

      CREATE INDEX idx_refresh_tokens_family ON refresh_tokens(family_id);

      CREATE UNIQUE INDEX uq_refresh_tokens_family_active
        ON refresh_tokens (family_id)
        WHERE is_revoked = FALSE;
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE refresh_tokens CASCADE;
      DROP TYPE refresh_tokens_revoked_reason;
    `);
  },
};

export default migration;
