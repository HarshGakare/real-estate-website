import mongoose from "mongoose";

// Side-effect import: guarantees every Mongoose model (User, Agent, Property,
// Inquiry, Lead, Otp, PropertyImage) is registered as soon as connectDB is
// imported anywhere. Without this, a route that only references a model in
// a type position — e.g. `InstanceType<typeof Agent>` — can have that import
// stripped as "type-only" by the compiler, so the schema never actually
// gets registered at runtime and any .populate("agent") throws
// `MissingSchemaError: Schema hasn't been registered for model "Agent"`.
import "@/models";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Missing MONGODB_URI environment variable. Add it to your .env.local file."
  );
}

/**
 * Next.js reloads modules on every hot-reload in dev and can spin up
 * multiple serverless function instances in production. Caching the
 * connection on the global object prevents creating a new connection
 * (and hitting MongoDB Atlas connection limits) on every request.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global._mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global._mongooseCache) {
  global._mongooseCache = cached;
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI as string, opts)
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

export default connectDB;
