export const USER_WORD_STATUS = ["known", "learning"] as const;

export type UserWordEntity = {
  userId: number;
  wordId: number;
  status: (typeof USER_WORD_STATUS)[number];
  createdAt: Date;
  updatedAt: Date;
};
