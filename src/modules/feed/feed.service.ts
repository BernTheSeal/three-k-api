import { feedRepo } from "./feed.repo";

import { ListInput, ListOutput } from "./feed.service.type";

const list = async (input: ListInput): Promise<ListOutput> => {
  const { userId, cursor, limit, status } = input;

  const sentences = await feedRepo.list({ userId, cursor, limit, status });

  const hasMore = sentences.length > limit;
  const nextCursor = hasMore ? sentences[sentences.length - 1]!.sentenceId : null;
  const clearedSentences = hasMore ? sentences.slice(0, limit) : sentences;

  return { nextCursor, feed: clearedSentences };
};

export const feedService = {
  list,
};
