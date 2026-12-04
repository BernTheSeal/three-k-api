import { dbProvider } from "@/shared/lib/db";
import { PosEntity } from "@/shared/types/entities";

const getAll = async () => {
  const executor = dbProvider.getExecutor<PosEntity>();

  const result = await executor(
    `
    SELECT * FROM pos
    `,
    [],
  );

  return result.rows;
};

export const posRepo = {
  getAll,
};
