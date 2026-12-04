import { CreateInput, CreateOutput, RemoveInput, RemoveOutput, UpdateInput, UpdateOutput } from "./userWord.service.type";
import { userWordRepo } from "./userWord.repo";

import { NotFoundError } from "@/shared/errors";

const create = async (input: CreateInput): Promise<CreateOutput> => {
  return userWordRepo.create(input);
};

const remove = async (input: RemoveInput): Promise<RemoveOutput> => {
  const removedUserWord = await userWordRepo.remove(input);

  if (!removedUserWord) {
    throw new NotFoundError({ message: "This word is not in your saved list.", code: "USER_WORD_NOT_FOUND" });
  }

  return removedUserWord;
};

const update = async (input: UpdateInput): Promise<UpdateOutput> => {
  const updatedUserWord = await userWordRepo.update(input);

  if (!updatedUserWord) {
    throw new NotFoundError({ message: "The word is not in your saved list.", code: "USER_WORD_NOT_FOUND" });
  }

  return updatedUserWord;
};

export const userWordService = {
  create,
  remove,
  update,
};
