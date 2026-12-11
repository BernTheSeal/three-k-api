import { PoolClient } from "pg";

const migration = {
  version: 8,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TYPE auth_accounts_provider AS ENUM ('local', 'google');

      CREATE TABLE auth_accounts (
        auth_account_id SERIAL NOT NULL,
        user_id INTEGER NOT NULL,
        provider auth_accounts_provider NOT NULL,
        provider_account_id VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        password_hash VARCHAR(255),
        is_verified BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_auth_accounts PRIMARY KEY (auth_account_id),
        CONSTRAINT fk_auth_accounts_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,

        CONSTRAINT uq_auth_accounts_provider_account_provider UNIQUE (provider_account_id, provider),
        CONSTRAINT uq_auth_accounts_user_provider UNIQUE (user_id, provider),
        CONSTRAINT uq_auth_accounts_email_provider UNIQUE (email, provider)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE auth_accounts CASCADE;
      DROP TYPE auth_accounts_provider;
    `);
  },
};

export default migration;
