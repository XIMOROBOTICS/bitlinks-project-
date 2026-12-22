import { MongoClient } from "mongodb";

export default function getMongoClient() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!globalThis._bitlinksMongoClientPromise) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    globalThis._bitlinksMongoClientPromise = client.connect();
  }

  return globalThis._bitlinksMongoClientPromise;
}