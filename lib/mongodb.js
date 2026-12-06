import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || process.env.BETTER_AUTH_MONGODB_URI;

if (!uri) {
  throw new Error("Please define MONGODB_URI in your .env.local file");
}

const globalForMongo = globalThis;

if (!globalForMongo._mongoClient || globalForMongo._mongoClientUri !== uri) {
  globalForMongo._mongoClient = new MongoClient(uri);
  globalForMongo._mongoClientUri = uri;
}

export const mongoClient = globalForMongo._mongoClient;
export const db = mongoClient.db("socialServeDB");
