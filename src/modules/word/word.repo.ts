import { FindByWordParams, FindByWordResult, GetAllResult, ListParams, ListResult } from "./word.repo.type";

import { dbProvider } from "@/shared/lib/db";
import { FindTxOptions } from "@/shared/types/transaction.type";

const getAll = async (tx?: FindTxOptions) => {
  const executor = dbProvider.getExecutor<GetAllResult>(tx?.client);

  const result = await executor(`SELECT * FROM words`, []);

  return result.rows;
};

const list = async (params: ListParams, tx?: FindTxOptions) => {
  const { offset, limit } = params.paginate;
  const { search, pos, level } = params.filters;

  const conditions: string[] = [];
  const queryParams: unknown[] = [offset, limit];

  if (search) {
    queryParams.push(search);
    conditions.push(`word ILIKE '%' || $${queryParams.length} || '%'`);
  }

  if (pos && pos.length > 0) {
    queryParams.push(pos);
    conditions.push(`pos && $${queryParams.length}::varchar[]`);
  }

  if (level && level.length > 0) {
    queryParams.push(level);
    conditions.push(`level && $${queryParams.length}::varchar[]`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const executor = dbProvider.getExecutor<ListResult>(tx?.client);

  const result = await executor(
    `
      WITH enriched_words AS (
        SELECT 
          w.word_id,
          w.word,
          array_agg(DISTINCT p.pos) AS pos, 
          array_agg(DISTINCT l.level) AS level
        FROM words w
        JOIN word_pos_levels wpl ON w.word_id = wpl.word_id
        JOIN pos p ON p.pos_id = wpl.pos_id
        JOIN levels l ON l.level_id = wpl.level_id
        GROUP BY w.word_id, w.word
      ),

      filtered_words AS (
        SELECT 
          *, 
          COUNT(*) OVER()::int total_words 
        FROM enriched_words
        ${where}
      ),

      paginate_words AS (
        SELECT * FROM filtered_words
        ORDER BY word
        OFFSET $1 LIMIT $2
      )

      SELECT * FROM paginate_words 
    `,
    queryParams,
  );

  return result.rows;
};

const findByWord = async (params: FindByWordParams, tx?: FindTxOptions) => {
  const { word } = params;

  const executor = dbProvider.getExecutor<FindByWordResult>(tx?.client);

  const lock = dbProvider.getLock(tx?.lock);

  const result = await executor(
    `
        SELECT 
          w.word_id,
          w.word,
          p.pos,
          l.level,
          wp.*
        FROM words w
        JOIN word_pos_levels wpl ON w.word_id = wpl.word_id
        JOIN pos p ON p.pos_id  = wpl.pos_id
        JOIN levels l ON l.level_id  = wpl.level_id
        JOIN word_phonetics wp ON wp.word_id = w.word_id
        WHERE w.word = $1 
        ${lock}`,
    [word],
  );

  return result.rows;
};

export const wordRepo = {
  getAll,
  list,
  findByWord,
};
