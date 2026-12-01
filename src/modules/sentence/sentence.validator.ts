import { stringSchema, objectSchema, GetInfer, numberSchema, arraySchema } from "@/shared/lib/validate";

export const createSchema = objectSchema("create", {
  body: objectSchema("body", {
    sentence: stringSchema("sentence", { min: 1, max: 250 }),
  }),
});

export const ListSchema = objectSchema("list", {
  query: objectSchema("query", {
    cursor: numberSchema("cursor", { min: 1, int: true, fromString: true }).optional(),
    limit: numberSchema("limit", { min: 1, max: 30, int: true, fromString: true }).default(30),
    userIds: arraySchema("user ids", numberSchema("user id", { fromString: true }), { fromUrl: true }).default([]),
    wordIds: arraySchema("word ids", numberSchema("word id", { fromString: true }), { fromUrl: true }).default([]),
  }),
});

export const removeSchema = objectSchema("remove", {
  params: objectSchema("params", {
    sentenceId: numberSchema("sentence id", { fromString: true }),
  }),
});

export type CreateDto = GetInfer<typeof createSchema>;
export type ListDto = GetInfer<typeof ListSchema>;
export type RemoveDto = GetInfer<typeof removeSchema>;
