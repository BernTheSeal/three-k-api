import { wordRepo } from "./word.repo";
import { wordCache } from "./word.cache";
import {
  ListInput,
  ListOutput,
  FindByWordInput,
  FindByWordOutput,
  FindByWordWithSensesInput,
  FindByWordWithSensesOutput,
  GetWordIdsFromCacheInput,
  GetWordIdsFromCacheOutput,
} from "./word.service.type";

import { dictionaryAdapter } from "@/shared/external/dictionary";
import { singleFlightHelper } from "@/shared/helpers/singleflight.helper";
import { logUtil } from "@/shared/utils/log.util";

const initializeWordsCache = async () => {
  const length = await wordCache.getLen();

  if (length > 0) {
    logUtil.info("Words cache already initialized, skipping.");
    return;
  }
  const words = await wordRepo.getAll();

  const wordsObject = words.reduce(
    (acc, curr) => {
      acc[curr.word] = curr.wordId;
      return acc;
    },
    {} as Record<string, number>,
  );

  await wordCache.setAll({ keys: wordsObject });

  logUtil.info(`Words cache initialized with ${words.length} words.`);
};

const getWordIdsFromCache = async (input: GetWordIdsFromCacheInput): Promise<Array<GetWordIdsFromCacheOutput>> => {
  const { words } = input;
  return await wordCache.getIndexMany({ keys: words });
};

const list = async (input: ListInput): Promise<ListOutput> => {
  const { filters, userId } = input;
  const { limit, page } = input.paginate;

  const offset = (page - 1) * limit;

  const words = await wordRepo.list({
    filters,
    paginate: {
      limit,
      offset,
    },
    userId,
  });

  const total = words[0]?.total ?? 0;
  const nextPage = page * limit < total ? page + 1 : null;

  const cleanedWords = words.map(({ total, ...rest }) => rest);

  return {
    nextPage,
    total,
    words: cleanedWords,
  };
};

const findByWord = async (input: FindByWordInput): Promise<FindByWordOutput | null> => {
  const { word } = input;

  const wordFromCache = await wordCache.get({ key: word });

  if (wordFromCache) {
    return wordFromCache;
  }

  return await singleFlightHelper.run(`word:${word}`, async () => {
    const wordResult = await wordRepo.findByWord({ word });

    if (!wordResult) {
      return null;
    }

    await wordCache.set({ key: word, value: wordResult });
    return wordResult;
  });
};

const findByWordWithSenses = async (input: FindByWordWithSensesInput): Promise<FindByWordWithSensesOutput | null> => {
  const { word } = input;

  const wordResult = await findByWord({ word });

  if (!wordResult) {
    return null;
  }

  const dictionaryResponse = await dictionaryAdapter.get({ word });

  const sensesByPos = new Map<string, (typeof dictionaryResponse)[0]["senses"]>();

  for (const { pos, senses } of dictionaryResponse) {
    sensesByPos.set(pos, [...(sensesByPos.get(pos) ?? []), ...senses]);
  }

  return {
    ...wordResult,
    entries: wordResult.entries.map((e) => ({
      ...e,
      senses: sensesByPos.get(e.pos) ?? [],
    })),
  };
};

export const wordService = {
  initializeWordsCache,
  getWordIdsFromCache,
  list,
  findByWord,
  findByWordWithSenses,
};
