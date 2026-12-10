import { booleanSchema, GetInfer, objectSchema } from "@/shared/lib/validate";

export const updateSettingsSchema = objectSchema("update settings", {
  body: objectSchema("body", {
    isSentencesPublic: booleanSchema("isSentencesPublic").optional(),
  }).refine((data) => Object.keys(data).length > 0, { message: "At least one setting must be provided." }),
});

export type UpdateSettingsDto = GetInfer<typeof updateSettingsSchema>;
