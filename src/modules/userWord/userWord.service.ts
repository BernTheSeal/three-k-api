import { RemoveInput, RemoveOutput, UpsertInput, UpsertOutput } from "./userWord.service.type";
import { userWordRepo } from "./userWord.repo";

import { NotFoundError } from "@/shared/errors";

const upsert = async (input: UpsertInput): Promise<UpsertOutput> => {
  return await userWordRepo.upsert(input);
};

const remove = async (input: RemoveInput): Promise<RemoveOutput> => {
  const removedUserWord = await userWordRepo.remove(input);

  if (!removedUserWord) {
    throw new NotFoundError({ message: "This word is not in your saved list.", code: "USER_WORD_NOT_FOUND" });
  }

  return removedUserWord;
};

export const userWordService = {
  upsert,
  remove,
};
