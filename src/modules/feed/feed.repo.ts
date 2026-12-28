import { ListParams, ListResult } from "./feed.repo.type";

import { dbProvider } from "@/shared/lib/db";

const list = async (params: ListParams) => {
  const { cursor, limit, userId, status } = params;

  const values: any[] = [userId, limit + 1];
  const userIdParamIndex = 1;
  const limitParamIndex = 2;
  const conditions: string[] = ["us.is_sentences_public ", ` s.user_id <> $${userIdParamIndex}`];

  if (cursor) {
    values.push(cursor);
    conditions.push(`s.sentence_id <= $${values.length}`);
  }

  if (status) {
    values.push(status);

    conditions.push(`
        EXISTS (
          SELECT 1
          FROM user_words uw
          JOIN sentence_words sw ON sw.word_id = uw.word_id
          WHERE
            uw.user_id = $${userIdParamIndex} AND
            uw.status = $${values.length} AND
            sw.sentence_id = s.sentence_id
        )
      `);
  }

  const where = `WHERE ${conditions.join(" AND ")}`;

  const executor = dbProvider.getExecutor<ListResult>();

  const result = await executor(
    `
    WITH filtered_feed AS (
      SELECT 
        s.sentence_id, 
        s.user_id, 
        s.created_at 
      FROM sentences s
      JOIN user_settings us ON us.user_id = s.user_id
      ${where}
      ORDER BY s.sentence_id DESC
      LIMIT $${limitParamIndex}
    )

    SELECT
      fd.sentence_id,
      fd.user_id,
      fd.created_at,
      u.username,
      my_sr.status AS user_reaction,

      (
        SELECT COUNT(*)::int FROM sentence_reactions sr
        WHERE sr.sentence_id = fd.sentence_id
          AND sr.status = 'like'
      ) AS like_count,

      json_agg(
        json_build_object(
          'word_id', sw.word_id,
          'word', w.word,
          'surface_form', sw.surface_form,
          'pos_id', sw.pos_id,
          'pos', p.pos,
          'position', sw.position,
          'is_merge_prev', sw.is_merge_prev,
          'is_capitalize', sw.is_capitalize,
          'is_punc', sw.is_punc,
          'user_status', uw.status
        ) ORDER BY sw.position
      ) AS words

    FROM filtered_feed fd

    JOIN users u ON u.user_id = fd.user_id
    JOIN sentence_words sw ON sw.sentence_id = fd.sentence_id
    JOIN pos p ON p.pos_id = sw.pos_id
    LEFT JOIN words w ON w.word_id = sw.word_id
    LEFT JOIN user_words uw ON uw.word_id = sw.word_id AND uw.user_id = $${userIdParamIndex}
    LEFT JOIN sentence_reactions my_sr ON my_sr.sentence_id = fd.sentence_id AND my_sr.user_id = $${userIdParamIndex}

    GROUP BY fd.sentence_id, fd.user_id, fd.created_at, u.username, my_sr.status
    ORDER BY fd.sentence_id DESC
    `,
    values,
  );

  return result.rows;
};

export const feedRepo = {
  list,
};
