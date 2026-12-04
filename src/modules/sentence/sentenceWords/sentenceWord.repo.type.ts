import { SentenceWordEntity } from "@/shared/types/entities";

export type CreateBulkParams = {
  sentenceId: SentenceWordEntity["sentenceId"];
  sentenceWords: Array<Omit<SentenceWordEntity, "sentenceId">>;
};
