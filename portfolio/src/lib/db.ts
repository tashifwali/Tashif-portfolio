import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

let cached = global.mongooseCache;

if (!cached) {
  cached = global.mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
  // Read env var INSIDE the function — not at module load time.
  // On Vercel's serverless runtime, top-level process.env reads can
  // capture undefined if the module is evaluated before env injection.
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    const envKeys = Object.keys(process.env).filter(
      (k) =>
        !k.includes("SECRET") &&
        !k.includes("PASSWORD") &&
        !k.includes("KEY") &&
        !k.includes("TOKEN")
    );
    throw new Error(
      `MONGODB_URI environment variable is missing. Available env keys: ${envKeys.join(", ")}`
    );
  }

  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    };

    cached!.promise = mongoose.connect(uri, opts).then((m) => {
      console.log("Connected to MongoDB successfully.");
      return m;
    });
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    throw e;
  }

  return cached!.conn;
}
