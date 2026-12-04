import { GetInput, GetOutput } from "./dictionary.adapter.type";

import { dictionaryCache } from "./dictionary.cache";
import { fetchDictionaryEntry } from "./dictionary.client";
import { fetchSensesSchema } from "./dictionary.validator";

import { singleFlightHelper } from "@/shared/helpers/singleflight.helper";

const get = async (input: GetInput): Promise<Map<string, Array<GetOutput>>> => {
  const { word } = input;
  const sensesFromCache = await dictionaryCache.get({ key: word });

  if (sensesFromCache) {
    return new Map(Object.entries(sensesFromCache));
  }

  try {
    return await singleFlightHelper.run(`dictionary:${word}`, async () => {
      const wordEntry = await fetchDictionaryEntry(word);

      const parsedData = fetchSensesSchema.parse(wordEntry);

      const mappedData = parsedData.entries.reduce(
        (acc: Map<string, Array<GetOutput>>, curr) =>
          acc.set(curr.partOfSpeech, [...(acc.get(curr.partOfSpeech) || []), ...curr.senses]),
        new Map<string, Array<GetOutput>>(),
      );

      await dictionaryCache.set({ key: word, value: Object.fromEntries(mappedData) });

      return mappedData;
    });
  } catch (error) {
    return new Map();
  }
};

export const dictionaryAdapter = {
  get,
};
