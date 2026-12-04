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
import { wordConfig } from "@/shared/config/word.config";
import { paginationUtil } from "@/shared/utils/pagination.util";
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
  const { filters, paginate } = input;

  const limit = wordConfig.pagination.limit;

  const safeOffset = paginationUtil.getSafeOffset({ limit, offset: paginate?.offset });

  const words = await wordRepo.list({
    filters,
    paginate: {
      limit,
      offset: safeOffset,
    },
  });

  const firstWord = words[0];

  const totalWords = firstWord ? firstWord.totalWords : 0;

  const cleanedWords = words.map(({ totalWords, ...rest }) => rest);

  const hasMore = totalWords > safeOffset + limit;

  const nextOffset = safeOffset + limit;

  return {
    paginate: { hasMore, nextOffset },
    total: totalWords,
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
    const wordResponse = await wordRepo.findByWord({ word });

    const first = wordResponse[0];

    if (!first) {
      return null;
    }

    const wordDetails = {
      wordId: first.wordId,
      word: first.word,
      phonetics: [...new Map(wordResponse.map((w) => [w.locale, { locale: w.locale, text: w.text, mp3: w.mp3 }])).values()],
      entries: [...new Map(wordResponse.map((w) => [w.pos, { pos: w.pos, level: w.level }])).values()],
    };

    await wordCache.set({ key: word, value: wordDetails });

    return wordDetails;
  });
};

const findByWordWithSenses = async (input: FindByWordWithSensesInput): Promise<FindByWordWithSensesOutput | null> => {
  const { word } = input;

  const wordResponse = await findByWord({ word });

  if (!wordResponse) {
    return null;
  }

  const senses = await dictionaryAdapter.get({ word });
  const missingPos: string[] = [];

  for (const [key] of senses) {
    const isExists = wordResponse.entries.some((e) => e.pos == key);

    if (!isExists) {
      missingPos.push(key);
    }
  }

  if (missingPos.length > 0) {
    logUtil.warning(`SOME POS ARE MISSING FOR ${word}`, { payload: missingPos });
  }

  const mergeWordAndSenses = {
    ...wordResponse,
    entries: wordResponse.entries.map((e) => ({
      ...e,
      senses: senses.get(e.pos) || [],
    })),
  };

  return mergeWordAndSenses;
};

export const wordService = {
  initializeWordsCache,
  getWordIdsFromCache,
  list,
  findByWord,
  findByWordWithSenses,
};
