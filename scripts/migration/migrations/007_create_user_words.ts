import { PoolClient } from "pg";

const migration = {
  version: 7,

  up: async (client: PoolClient) => {
    await client.query(`  
      CREATE TYPE user_words_status AS ENUM ('learning', 'known');

      CREATE TABLE user_words (
        user_id INTEGER NOT NULL,
        word_id INTEGER NOT NULL,
        status user_words_status NOT NULL DEFAULT 'learning',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            
        CONSTRAINT pk_user_words PRIMARY KEY (user_id, word_id),
        CONSTRAINT fk_user_words_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
        CONSTRAINT fk_user_words_word FOREIGN KEY (word_id) REFERENCES words(word_id)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE user_words;
      DROP TYPE user_words_status;
    `);
  },
};

export default migration;
