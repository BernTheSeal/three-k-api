import { responseHelper } from "@/shared/helpers/response.helper";
import { UpdateSettings, GetSettings } from "./user.dto";
import { HTTP_STATUS } from "@/shared/constants/httpStatus.const";
import { userService } from "./user.service";

const updateSettings: UpdateSettings = async (req, res) => {
  const { userId } = res.locals.user;
  const { isSentencesPublic } = res.locals.validatedData.body;

  const updatedSettings = await userService.updateSettings({ userId, isSentencesPublic });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "User settings updated successfully.", updatedSettings);
};

const getSettings: GetSettings = async (req, res) => {
  const { userId } = res.locals.user;

  const settings = await userService.getSettings({ userId });

  responseHelper.sendSuccess(res, HTTP_STATUS.OK, "User settings fetched successfully.", settings);
};

export const userController = {
  updateSettings,
  getSettings,
};
