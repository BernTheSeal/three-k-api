import { GetInput, GetOutput } from "./dictionary.adapter.type";

import { dictionaryCache } from "./dictionary.cache";
import { fetchDictionaryEntry } from "./dictionary.client";
import { fetchEntrySchema } from "./dictionary.validator";

import { singleFlightHelper } from "@/shared/helpers/singleflight.helper";

const get = async (input: GetInput): Promise<Array<GetOutput>> => {
  const { word } = input;

  const entriesFromCache = await dictionaryCache.get({ key: word });

  if (entriesFromCache) {
    return entriesFromCache;
  }

  return await singleFlightHelper.run(`dictionary:${word}`, async () => {
    const dictionaryResponse = await fetchDictionaryEntry(word);

    const parsed = fetchEntrySchema.safeParse(dictionaryResponse);

    if (!parsed.success) {
      return [];
    }

    const entries = parsed.data.entries.map(({ partOfSpeech, ...e }) => ({
      ...e,
      pos: partOfSpeech,
    }));

    await dictionaryCache.set({ key: word, value: entries });
    return entries;
  });
};

export const dictionaryAdapter = {
  get,
};
