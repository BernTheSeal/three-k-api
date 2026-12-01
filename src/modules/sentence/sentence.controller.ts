import { Create, List, Remove } from "./sentence.dto";
import { sentenceService } from "./sentence.service";

import { responseHelper } from "@/shared/helpers/response.helper";
import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";

const create: Create = async (req, res) => {
  const { sentence } = res.locals.validatedData.body;
  const { userId } = res.locals.user;

  const createdSentence = await sentenceService.create({ userId, sentence });

  responseHelper.sendSuccess(res, HTTP_STATUS.CREATED, "Sentence created successfully!", createdSentence);
};

const list: List = async (req, res) => {
  const { cursor, limit, userIds, wordIds } = res.locals.validatedData.query;

  const { nextCursor, sentences } = await sentenceService.list({
    paginate: { cursor, limit },
    by: { userIds, wordIds },
  });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "Sentences listed successfully!", { nextCursor, sentences });
};

const remove: Remove = async (req, res) => {
  const { sentenceId } = res.locals.validatedData.params;
  const { userId } = res.locals.user;

  await sentenceService.remove({ userId, sentenceId });
  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "Sentence deleted successfully!");
};

export const sentenceController = {
  create,
  list,
  remove,
};
