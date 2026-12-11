import { PoolClient } from "pg";

const migration = {
  version: 5,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE levels (
        level_id SERIAL NOT NULL,
        level VARCHAR UNIQUE NOT NULL,

        CONSTRAINT pk_levels PRIMARY KEY (level_id)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE levels CASCADE`);
  },
};

export default migration;
