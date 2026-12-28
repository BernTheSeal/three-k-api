import { dbProvider } from "@/shared/lib/db";
import { RemoveParams, UpsertParams } from "./sentenceReaction.repo.type";

const upsert = async (params: UpsertParams) => {
  const { userId, sentenceId, status } = params;

  const executor = dbProvider.getExecutor();

  await executor(
    `
        INSERT INTO sentence_reactions (sentence_id, user_id, status)
        VALUES ($1, $2, $3)  
        ON CONFLICT (sentence_id, user_id)
          DO UPDATE SET
          status = EXCLUDED.status,
          updated_at = NOW();
      `,
    [sentenceId, userId, status],
  );
};

const remove = async (params: RemoveParams) => {
  const { userId, sentenceId } = params;

  const executor = dbProvider.getExecutor();

  await executor(
    `
      DELETE FROM sentence_reactions
      WHERE 
        user_id = $1 AND sentence_id = $2
      `,
    [userId, sentenceId],
  );
};

export const sentenceReactionRepo = {
  upsert,
  remove,
};
