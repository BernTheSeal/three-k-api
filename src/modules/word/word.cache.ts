import { SetInput, GetOutput, GetInput, SetAllInput, GetIndexManyInput, GetIndexManyOutput } from "./word.cache.type";

import { wordConfig } from "@/shared/config/word.config";
import { cacheProvider } from "@/shared/lib/cache";

const NAMESPACE = wordConfig.cache.detail.namespace;
const VERSION = wordConfig.cache.detail.version;
const TTL = wordConfig.cache.detail.ttlSec;
const HASH_KEY = wordConfig.cache.all.key;

const set = async (input: SetInput): Promise<void> => {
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

const setAll = async (input: SetAllInput) => {
  const { keys } = input;
  await cacheProvider.setHash(HASH_KEY, keys);
};

const getLen = async (): Promise<number> => {
  return await cacheProvider.hashLen(HASH_KEY);
};

const getIndexMany = async (input: GetIndexManyInput): Promise<Array<GetIndexManyOutput>> => {
  const { keys } = input;
  const result = await cacheProvider.getHashMany(HASH_KEY, keys);
  return result.map((value) => (value !== null ? Number(value) : null));
};

export const wordCache = {
  set,
  get,
  setAll,
  getLen,
  getIndexMany,
};
