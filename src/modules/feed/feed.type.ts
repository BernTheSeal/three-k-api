import {
  SentenceEntity,
  UserEntity,
  SentenceWordEntity,
  WordEntity,
  UserWordEntity,
  PosEntity,
  SentenceReaction,
} from "@/shared/types/entities";

export type Feed = { userReaction?: SentenceReaction["status"]; likeCount: number } & SentenceEntity &
  Pick<UserEntity, "username"> & {
    words: Array<
      SentenceWordEntity & { word: WordEntity["word"] | null; userStatus?: UserWordEntity["status"] } & Pick<PosEntity, "pos">
    >;
  };
