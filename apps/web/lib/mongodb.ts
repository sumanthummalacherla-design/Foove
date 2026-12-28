import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || (process.env.NODE_ENV === "production" ? "" : "mongodb://127.0.0.1:27017/foove");

if (!uri) {
  throw new Error("MONGODB_URI must be set before running Foove in production.");
}

const globalForMongo = globalThis as typeof globalThis & {
  fooveMongoClient?: MongoClient;
};

export const mongoClient = globalForMongo.fooveMongoClient ?? new MongoClient(uri, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 15000,
});

if (process.env.NODE_ENV !== "production") {
  globalForMongo.fooveMongoClient = mongoClient;
}

export const mongoDb = mongoClient.db(process.env.MONGODB_DB || "foove");
