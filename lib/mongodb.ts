import { MongoClient, type Db } from "mongodb";

declare global {
  var __deetcMongoClient: Promise<MongoClient> | undefined;
}

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    if (!global.__deetcMongoClient) {
      global.__deetcMongoClient = new MongoClient(uri).connect();
    }
    const client = await global.__deetcMongoClient;
    return client.db(process.env.MONGODB_DB || "deetc");
  } catch (error) {
    global.__deetcMongoClient = undefined;
    console.error("MongoDB connection failed:", error);
    return null;
  }
}
