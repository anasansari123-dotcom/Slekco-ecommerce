import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export function getMongoUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri === "YOUR_MONGODB_CONNECTION_STRING") return undefined;
  return withDatabaseName(uri);
}

function withDatabaseName(uri: string) {
  try {
    const url = new URL(uri);
    if (!url.pathname || url.pathname === "/") {
      url.pathname = "/slekco";
    }
    return url.toString();
  } catch {
    return uri;
  }
}

export async function connectDB() {
  const uri = getMongoUri();
  if (!uri) return null;

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch {
    cached.promise = null;
    cached.conn = null;
    return null;
  }
}

export function isDatabaseConfigured() {
  return Boolean(getMongoUri());
}
