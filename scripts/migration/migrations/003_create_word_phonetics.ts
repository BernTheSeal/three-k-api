import { PoolClient } from "pg";

const migration = {
  version: 3,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE word_phonetics (
        word_id INTEGER NOT NULL,
        locale VARCHAR NOT NULL,
        "text" VARCHAR NOT NULL,
        mp3 VARCHAR NOT NULL,
        
        CONSTRAINT pk_word_phonetics PRIMARY KEY (word_id, locale),
        CONSTRAINT fk_word_phonetics_word FOREIGN KEY (word_id) REFERENCES words(word_id) ON DELETE CASCADE
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE word_phonetics CASCADE`);
  },
};

export default migration;
