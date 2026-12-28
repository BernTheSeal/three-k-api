import { PoolClient } from "pg";

const migration = {
  version: 14,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TYPE sentence_reactions_status AS ENUM ('like', 'dislike');

      CREATE TABLE sentence_reactions (
        user_id INTEGER NOT NULL,
        sentence_id INTEGER NOT NULL,
        status sentence_reactions_status NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_sentence_reactions PRIMARY KEY (sentence_id, user_id), 
        CONSTRAINT fk_sentence_reactions_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
        CONSTRAINT fk_sentence_reactions_sentence FOREIGN KEY (sentence_id) REFERENCES sentences(sentence_id) ON DELETE CASCADE
      );

      CREATE INDEX idx_sentence_reactions_likes
        ON sentence_reactions (sentence_id)
        WHERE status = 'like';
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
      DROP TABLE sentence_reactions;
      DROP TYPE sentence_reactions_status;
    `);
  },
};

export default migration;
