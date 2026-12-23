import { Discover, Me } from "./feed.dto";

import { responseHelper } from "@/shared/helpers/response.helper";
import { feedService } from "./feed.service";
import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";

const discover: Discover = async (req, res) => {
  const { userId } = res.locals.user;
  const { cursor, limit } = res.locals.validatedData.query;

  const { nextCursor, feed } = await feedService.list({ userId, cursor, limit });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "feed fetched successfully!", { nextCursor, feed });
};

const me: Me = async (req, res) => {
  const { userId } = res.locals.user;
  const { cursor, limit } = res.locals.validatedData.query;

  const { nextCursor, feed } = await feedService.list({ userId, cursor, limit, status: "learning" });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "feed fetched successfully!", { nextCursor, feed });
};

export const feedController = {
  discover,
  me,
};
