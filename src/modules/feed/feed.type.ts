import { SentenceEntity, UserEntity, SentenceWordEntity, WordEntity, UserWordEntity, PosEntity } from "@/shared/types/entities";

export type Feed = SentenceEntity &
  Pick<UserEntity, "username"> & {
    words: Array<
      SentenceWordEntity & { word: WordEntity["word"] | null; userStatus?: UserWordEntity["status"] } & Pick<PosEntity, "pos">
    >;
  };
