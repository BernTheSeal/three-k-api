import { PoolClient } from "pg";

const migration = {
  version: 6,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE word_pos_levels (
        word_id INTEGER NOT NULL,
        pos_id INTEGER NOT NULL,
        level_id INTEGER NOT NULL,

        CONSTRAINT pk_word_pos_levels PRIMARY KEY (word_id, pos_id, level_id),
        CONSTRAINT fk_word_pos_levels_word FOREIGN KEY (word_id) REFERENCES words(word_id) ON DELETE CASCADE,
        CONSTRAINT fk_word_pos_levels_pos FOREIGN KEY (pos_id) REFERENCES pos(pos_id),
        CONSTRAINT fk_word_pos_levels_level FOREIGN KEY (level_id) REFERENCES levels(level_id)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE word_pos_levels CASCADE`);
  },
};

export default migration;
