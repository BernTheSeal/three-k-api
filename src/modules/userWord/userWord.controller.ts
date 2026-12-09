import { userWordService } from "./userWord.service";
import { Remove, Upsert } from "./userWord.dto";

import { responseHelper } from "@/shared/helpers/response.helper";
import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";

const upsert: Upsert = async (req, res) => {
  const { userId } = res.locals.user;
  const { wordId } = res.locals.validatedData.params;
  const { status } = res.locals.validatedData.body;

  const userWord = await userWordService.upsert({ userId, wordId, status });

  responseHelper.sendSuccess(res, 200, "Word status saved successfully.", userWord);
};

const remove: Remove = async (req, res) => {
  const { wordId } = res.locals.validatedData.params;
  const { userId } = res.locals.user;

  await userWordService.remove({ wordId, userId });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "Word was successfully removed!", { wordId });
};

export const userWordController = {
  upsert,
  remove,
};
