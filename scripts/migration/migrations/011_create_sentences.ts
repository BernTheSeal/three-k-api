import { PoolClient } from "pg";

const migration = {
  version: 11,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE sentences (
        sentence_id SERIAL NOT NULL,
        user_id INTEGER NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_sentences PRIMARY KEY (sentence_id),
        CONSTRAINT fk_sentences_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
      );

      CREATE INDEX idx_sentences_user_sentence ON sentences (user_id, sentence_id);
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
        DROP TABLE sentences CASCADE;
    `);
  },
};

export default migration;
