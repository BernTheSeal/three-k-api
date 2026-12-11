import { PoolClient } from "pg";

const migration = {
  version: 2,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE words (
        word_id SERIAL NOT NULL,
        word VARCHAR UNIQUE NOT NULL,

        CONSTRAINT pk_words PRIMARY KEY (word_id)
      )
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE words CASCADE`);
  },
};

export default migration;
