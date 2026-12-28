import { enumSchema, GetInfer, numberSchema, objectSchema } from "@/shared/lib/validate";
import { SENTENCE_REACTION_STATUS } from "@/shared/types/entities";

export const upsertSchema = objectSchema("upsert", {
  body: objectSchema("body", {
    status: enumSchema("status", SENTENCE_REACTION_STATUS),
  }),
  params: objectSchema("params", {
    sentenceId: numberSchema("sentenceId", { int: true, fromString: true }),
  }),
});

export const removeSchema = objectSchema("remove", {
  params: objectSchema("params", {
    sentenceId: numberSchema("sentenceId", { int: true, fromString: true }),
  }),
});

export type UpsertDto = GetInfer<typeof upsertSchema>;
export type RemoveDto = GetInfer<typeof removeSchema>;
