import { UserEntity } from "./user.entity";

export type UserSettingEntitiy = {
  userId: UserEntity["userId"];
  isSentencesPublic: boolean;
};
