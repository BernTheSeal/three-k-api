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
  const { search, pos, level, status } = params.filters;
  const { userId } = params;

  const conditions: string[] = [];

  const values: unknown[] = [offset, limit, userId];

  if (search) {
    values.push(search);
    conditions.push(`word ILIKE '%' || $${values.length} || '%'`);
  }

  if (pos.length > 0) {
    values.push(pos);
    conditions.push(`pos && $${values.length}::varchar[]`);
  }

  if (level.length > 0) {
    values.push(level);
    conditions.push(`level && $${values.length}::varchar[]`);
  }

  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const executor = dbProvider.getExecutor<ListResult>(tx?.client);

  const result = await executor(
    `
      WITH with_pos_and_level AS (
        SELECT w.word_id, w.word,
              array_agg(DISTINCT p.pos) AS pos,
              array_agg(DISTINCT l.level) AS level
        FROM words w
        LEFT JOIN word_pos_levels wpl ON wpl.word_id = w.word_id
        LEFT JOIN pos p ON p.pos_id = wpl.pos_id
        LEFT JOIN levels l ON l.level_id = wpl.level_id
        GROUP BY w.word_id, w.word
      ),

      with_user_word AS (
        SELECT wpal.*, uw.status, uw.is_favorite
        FROM with_pos_and_level wpal
        LEFT JOIN user_words uw
          ON uw.word_id = wpal.word_id AND uw.user_id = $3
      ),

      filtered_words AS (
        SELECT *, COUNT(*) OVER()::int AS total
        FROM with_user_word
        ${where}  
      ),

      paginate_words AS (
        SELECT * FROM filtered_words
        ORDER BY word
        OFFSET $1 LIMIT $2
      )

      SELECT
        pw.word_id,
        pw.word,
        pw.pos,
        pw.level,
        pw.total,
        CASE WHEN pw.status IS NULL
          THEN NULL
          ELSE json_build_object('status', pw.status, 'is_favorite', pw.is_favorite)
        END AS user_word
      FROM paginate_words pw
      ORDER BY pw.word
    `,
    values,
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
        (
          SELECT 
            json_agg(json_build_object(
              'pos', p.pos,
              'level', l.level
            ))
          FROM word_pos_levels wpl
          JOIN pos p ON p.pos_id = wpl.pos_id
          JOIN levels l ON l.level_id = wpl.level_id
          WHERE wpl.word_id = w.word_id
        ) AS entries,
        (
          SELECT 
            json_agg(json_build_object(
              'text' , wp.text,
              'locale', wp.locale,
              'mp3', wp.mp3
            )) 
          FROM word_phonetics wp
          WHERE wp.word_id = w.word_id
        ) AS phonetics
      FROM words w
      WHERE w.word = $1
      ${lock}
    `,
    [word],
  );

  return result.rows[0];
};

export const wordRepo = {
  getAll,
  list,
  findByWord,
};
