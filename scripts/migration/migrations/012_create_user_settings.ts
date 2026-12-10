import { PoolClient } from "pg";

const migration = {
  version: 12,

  up: async (client: PoolClient) => {
    await client.query(`
        CREATE TABLE user_settings (
            user_id INTEGER PRIMARY KEY REFERENCES users(user_id) ON DELETE CASCADE,
            is_sentences_public BOOLEAN NOT NULL DEFAULT FALSE,
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
        DROP TABLE IF EXISTS user_settings;
    `);
  },
};

export default migration;
