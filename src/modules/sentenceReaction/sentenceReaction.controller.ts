import { Create, Remove } from "./sentenceReaction.dto";
import { sentenceReactionService } from "./sentenceReaction.service";

import { responseHelper } from "@/shared/helpers/response.helper";
import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";

const create: Create = async (req, res) => {
  const { userId } = res.locals.user;
  const { sentenceId } = res.locals.validatedData.params;
  const { status } = res.locals.validatedData.body;

  await sentenceReactionService.create({ userId, sentenceId, status });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "Reaction saved successfully");
};

const remove: Remove = async (req, res) => {
  const { userId } = res.locals.user;
  const { sentenceId } = res.locals.validatedData.params;

  await sentenceReactionService.remove({ userId, sentenceId });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "Reaction removed successfully");
};

export const sentenceReactionController = {
  create,
  remove,
};
