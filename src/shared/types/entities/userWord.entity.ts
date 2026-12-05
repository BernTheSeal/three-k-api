export const STATUS = ["known", "learning"] as const;

export type UserWordEntity = {
  userId: number;
  wordId: number;
  status: (typeof STATUS)[number];
  isFavorite: boolean;
  note: string | null;
  createdAt: Date;
  updatedAt: Date;
};
