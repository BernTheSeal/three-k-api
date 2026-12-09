import { enumSchema, arraySchema, stringSchema, objectSchema, GetInfer, numberSchema } from "@/shared/lib/validate";
import { POS, USER_WORD_STATUS } from "@/shared/types/entities";

export const listSchema = objectSchema("list", {
  query: objectSchema("query", {
    page: numberSchema("page", { min: 1, fromString: true }).default(1),
    limit: numberSchema("limit", { min: 1, max: 50, fromString: true }).default(50),
    search: stringSchema("search", { min: 1 }).optional(),
    pos: arraySchema("pos", enumSchema("pos elements", POS), { fromUrl: true }).default([]),
    level: arraySchema("levels", enumSchema("level ", ["a1", "a2", "b1", "b2", "c1", "c2"]), { fromUrl: true }).default([]),
    status: enumSchema("status", USER_WORD_STATUS).optional(),
  }),
});

export const getSchema = objectSchema("get", {
  params: objectSchema("params", {
    word: stringSchema("word", { min: 1, max: 255, toLowerCase: true }),
  }),
});

export type ListDto = GetInfer<typeof listSchema>;
export type GetDto = GetInfer<typeof getSchema>;
