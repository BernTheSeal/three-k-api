import { CreateInput, RemoveInput } from "./sentenceReaction.service.type";
import { sentenceReactionRepo } from "./sentenceReaction.repo";

const create = async (input: CreateInput) => {
  const { userId, sentenceId, status } = input;

  await sentenceReactionRepo.upsert({ userId, sentenceId, status });
};

const remove = async (input: RemoveInput) => {
  const { userId, sentenceId } = input;

  await sentenceReactionRepo.remove({ userId, sentenceId });
};

export const sentenceReactionService = {
  create,
  remove,
};
