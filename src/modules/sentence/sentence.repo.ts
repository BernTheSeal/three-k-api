import { CreateParams, CreateResult, ListParams, ListResult, RemoveParams, RemoveResult } from "./sentence.repo.type";

import { MutateTxOptions, FindTxOptions } from "@/shared/types/transaction.type";
import { dbProvider } from "@/shared/lib/db";

const create = async (params: CreateParams, tx?: MutateTxOptions) => {
  const { userId } = params;

  const executor = dbProvider.getExecutor<CreateResult>(tx?.client);

  const result = await executor(
    `
    INSERT INTO sentences (user_id)
    VALUES($1)
    RETURNING *
    `,
    [userId],
  );

  return result.rows[0]!;
};

const list = async (params: ListParams, tx?: FindTxOptions) => {
  const { cursor, limit } = params.paginate;
  const { userIds, wordIds } = params.by;

  const executor = dbProvider.getExecutor<ListResult>(tx?.client);
  const payload: any[] = [limit + 1];
  const conditions: string[] = [];

  if (cursor) {
    payload.push(cursor);
    conditions.push(`s.sentence_id <= $${payload.length}`);
  }

  if (userIds.length > 0) {
    payload.push(userIds);
    conditions.push(`s.user_id = ANY($${payload.length}::int[])`);
  }

  if (wordIds.length > 0) {
    payload.push(wordIds);
    conditions.push(`
      EXISTS (
        SELECT * FROM sentence_words sw
          WHERE sw.sentence_id = s.sentence_id AND
          sw.word_id = ANY($${payload.length}::int[])
      )
    `);
  }

  const where = conditions.length > 0 ? "WHERE " + conditions.join(" AND ") : "";

  const result = await executor(
    `
      WITH filtered_sentences AS (
        SELECT * FROM sentences s 
        ${where}
        ORDER BY s.sentence_id DESC
        LIMIT $1
      )

      SELECT
        fs.sentence_id,
        fs.user_id,
        fs.created_at,
        json_agg(
          json_build_object(
            'word_id', sw.word_id,
            'word', w.word,
            'pos_id', sw.pos_id,
            'pos', p.pos,
            'surface_form', sw.surface_form,
            'position', sw.position,
            'is_merge_prev', sw.is_merge_prev,
            'is_capitalize', sw.is_capitalize,
            'is_punc', sw.is_punc
          ) ORDER BY sw.position
        ) AS words
      FROM filtered_sentences fs
      
      JOIN sentence_words sw ON sw.sentence_id = fs.sentence_id
      JOIN pos p ON p.pos_id = sw.pos_id
      LEFT JOIN words w ON w.word_Id = sw.word_id

      GROUP BY fs.sentence_id, fs.user_id, fs.created_at
      ORDER BY fs.sentence_id DESC;
      `,
    payload,
  );

  return result.rows;
};

const remove = async (params: RemoveParams, tx?: MutateTxOptions) => {
  const { userId, sentenceId } = params;
  const executor = dbProvider.getExecutor<RemoveResult>(tx?.client);

  const result = await executor(
    `
    DELETE FROM sentences
    WHERE user_id = $1 AND sentence_id = $2  
    RETURNING *
  `,
    [userId, sentenceId],
  );

  return result.rows;
};

export const sentenceRepo = {
  create,
  list,
  remove,
};
