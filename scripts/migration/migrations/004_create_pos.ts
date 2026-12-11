import { PoolClient } from "pg";

const migration = {
  version: 4,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE pos (
        pos_id SERIAL NOT NULL,
        pos VARCHAR UNIQUE NOT NULL,

        CONSTRAINT pk_pos PRIMARY KEY (pos_id)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE pos CASCADE`);
  },
};

export default migration;
