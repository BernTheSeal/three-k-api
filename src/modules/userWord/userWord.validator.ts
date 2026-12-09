import { numberSchema, GetInfer, objectSchema, enumSchema } from "@/shared/lib/validate";
import { USER_WORD_STATUS } from "@/shared/types/entities";

export const upsertSchema = objectSchema("upsert", {
  body: objectSchema("body", {
    status: enumSchema("status", USER_WORD_STATUS).optional(),
  }),
  params: objectSchema("params", {
    wordId: numberSchema("word id", { fromString: true }),
  }),
});

export const removeSchema = objectSchema("remove", {
  params: objectSchema("params", {
    wordId: numberSchema("wordId", { fromString: true }),
  }),
});

export type UpsertDto = GetInfer<typeof upsertSchema>;
export type RemoveDto = GetInfer<typeof removeSchema>;
