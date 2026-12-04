import { SetInput, GetInput, GetOutput } from "./dictionary.cache.type";

import { cacheProvider } from "@/shared/lib/cache/cache.provider";
import { dictionaryConfig } from "@/shared/config/dictionary.config";

const NAMESPACE = dictionaryConfig.cache.namespace;
const VERSION = dictionaryConfig.cache.version;
const TTL = dictionaryConfig.cache.ttlSec;

const set = async (input: SetInput) => {
  const { key, value } = input;
  const cacheKey = cacheProvider.keyBuilder(NAMESPACE, VERSION, key);
  await cacheProvider.set(cacheKey, value, TTL);
};

const get = async (input: GetInput): Promise<GetOutput | null> => {
  const { key } = input;
  const cacheKey = cacheProvider.keyBuilder(NAMESPACE, VERSION, key);
  const value = await cacheProvider.get(cacheKey);
  return value !== null ? (value as GetOutput) : null;
};

export const dictionaryCache = {
  set,
  get,
};
