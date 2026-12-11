import { PoolClient } from "pg";

const migration = {
  version: 12,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE sentence_words (
        sentence_id INTEGER NOT NULL,
        word_id INTEGER,
        pos_id INTEGER NOT NULL,
        surface_form TEXT NOT NULL, 
        position INTEGER NOT NULL,
        is_merge_prev BOOLEAN NOT NULL,
        is_capitalize BOOLEAN NOT NULL,
        is_punc BOOLEAN NOT NULL,

        CONSTRAINT pk_sentence_words PRIMARY KEY (sentence_id, position),
        CONSTRAINT fk_sentence_words_sentence 
          FOREIGN KEY (sentence_id) REFERENCES sentences(sentence_id) ON DELETE CASCADE,
        CONSTRAINT fk_sentence_words_word FOREIGN KEY (word_id) REFERENCES words(word_id),
        CONSTRAINT fk_sentence_words_pos FOREIGN KEY (pos_id) REFERENCES pos(pos_id),

        CHECK (word_id IS NOT NULL OR is_punc)
      );
        
      CREATE INDEX idx_sentence_words_word_sentence
      ON sentence_words (word_id, sentence_id)
      WHERE word_id IS NOT NULL;
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`
        DROP TABLE sentence_words CASCADE;
    `);
  },
};

export default migration;
