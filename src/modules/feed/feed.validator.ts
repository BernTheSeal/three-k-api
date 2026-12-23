import { GetInfer, numberSchema, objectSchema } from "@/shared/lib/validate";

export const feedSchema = objectSchema("discover", {
  query: objectSchema("query", {
    cursor: numberSchema("cursor", { min: 1, int: true, fromString: true }).optional(),
    limit: numberSchema("limit", { min: 1, max: 30, int: true, fromString: true }).default(30),
  }),
});

export type FeedDto = GetInfer<typeof feedSchema>;
