import mongoose from "mongoose";

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGODB_URI) {
    console.error("⚠️ MONGODB_URI is not set in environment variables.");
    return null;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      })
      .then((conn) => {
        console.log(`✅ MongoDB connected: ${conn.connection.host}`);
        return conn;
      })
      .catch((error) => {
        cachedPromise = null;
        console.error(`⚠️ MongoDB connection error: ${error.message}`);
        console.error(
          `👉 TIP: Make sure your current IP address is on your MongoDB Atlas IP whitelist (0.0.0.0/0 recommended for Vercel/cloud): https://cloud.mongodb.com`
        );
        return null;
      });
  }

  return cachedPromise;
};

export default connectDB;
