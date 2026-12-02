import mongoose from "mongoose";
import { seedDatabaseFromDataDir } from "./localSeed.js";

const MONGODB_URI_DEV = process.env.MONGODB_URI;
const MONGODB_URI_PROD = process.env.MONGODB_URI_PROD;

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null, seeded: false };
}

async function getLocalMongoUri() {
  if (!global.mongoMemoryServer) {
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    global.mongoMemoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: "feta_lms_local",
      },
    });
  }
  return global.mongoMemoryServer.getUri();
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      maxPoolSize: 20,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4,
    };

    const useLocalOnly = process.env.USE_LOCAL_DB === "true";
    const configuredUri =
      process.env.NODE_ENV === "production" ? MONGODB_URI_PROD : MONGODB_URI_DEV;

    cached.promise = (async () => {
      if (!useLocalOnly && configuredUri) {
        try {
          return await mongoose.connect(configuredUri, opts);
        } catch (err) {
          if (process.env.NODE_ENV === "production") throw err;
          console.warn(
            "Configured MONGODB_URI unreachable, falling back to local data/ MongoDB cluster:",
            err.message
          );
        }
      }

      const localUri = await getLocalMongoUri();
      const conn = await mongoose.connect(localUri, opts);
      if (!cached.seeded) {
        await seedDatabaseFromDataDir();
        cached.seeded = true;
      }
      return conn;
    })();
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
