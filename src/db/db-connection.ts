import mongoose from 'mongoose';

// Pehle hi check kar lein ki environment variable mojood hai ya nahi
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

declare global {
  var mongoose: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  // Agar hamare paas pehle se connection hai, toh usse istemal karein
  if (cached.conn) {
    console.log("Using cached MongoDB connection.");
    return cached.conn;
  }

  // Agar connection ka koi promise nahi hai, toh ek naya banayein
  if (!cached.promise) {
    
    console.log("Creating new MongoDB connection promise.");
    cached.promise = mongoose.connect(MONGODB_URI).then((mongooseInstance) => {
      console.log("MongoDB connected successfully.");
      return mongooseInstance;
    });
  }
  
  try {
    // Connection ke promise ke resolve hone ka intezar karein
    cached.conn = await cached.promise;
  } catch (e) {
    // Agar error aaye, toh promise ko null kar dein taaki agli baar dobara koshish ho sake
    cached.promise = null;
    console.error("MongoDB connection error:", e);
    throw e;
  }

  return cached.conn;
}

export default connectDB;