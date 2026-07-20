import { MongoClient, Db } from "mongodb";

interface MongoCache {
  client: MongoClient | null;
  promise: Promise<MongoClient> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoCache: MongoCache | undefined;
}

const cache: MongoCache = global._mongoCache ?? { client: null, promise: null };
global._mongoCache = cache;

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define MONGODB_URI in .env.local");
  }
  if (cache.client) return cache.client;
  if (!cache.promise) {
    cache.promise = MongoClient.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
  }
  try {
    cache.client = await cache.promise;
    return cache.client;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  return client.db();
}
