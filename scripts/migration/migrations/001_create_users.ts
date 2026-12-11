import { PoolClient } from "pg";

const migration = {
  version: 1,

  up: async (client: PoolClient) => {
    await client.query(`
      CREATE TABLE users (
        user_id SERIAL NOT NULL,
        username VARCHAR(50) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CONSTRAINT pk_users PRIMARY KEY (user_id),
        CONSTRAINT uq_users_username UNIQUE (username)
      );
    `);
  },

  down: async (client: PoolClient) => {
    await client.query(`DROP TABLE users CASCADE`);
  },
};

export default migration;
