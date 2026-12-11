import { PoolClient } from "pg";

const migration = {
  version: 13,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE user_settings (
        user_id INTEGER NOT NULL,
        is_sentences_public BOOLEAN NOT NULL DEFAULT FALSE,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_user_settings PRIMARY KEY (user_id),
        CONSTRAINT fk_user_settings_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
      )
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE user_settings CASCADE;
    `);
  },
};

export default migration;
