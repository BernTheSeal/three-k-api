import { wordService } from "./word.service";
import { List, GetByWord } from "./word.dto";

import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";
import { responseHelper } from "@/shared/helpers/response.helper";

const list: List = async (req, res) => {
  const { page, limit, ...filters } = res.locals.validatedData.query;
  const { userId } = res.locals.user;

  const { words, total, nextPage } = await wordService.list({
    filters,
    paginate: {
      page,
      limit,
    },
    userId,
  });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "words successfully fetched.", { total, nextPage, words });
};

const getByWord: GetByWord = async (req, res) => {
  const { word } = res.locals.validatedData.params;

  const wordDetails = await wordService.findByWordWithSenses({
    word,
  });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "word successfully fetched.", wordDetails);
};

export const wordController = {
  list,
  getByWord,
};
