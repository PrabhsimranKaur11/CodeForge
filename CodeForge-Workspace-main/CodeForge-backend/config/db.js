import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`⚠️ MongoDB connection error: ${error.message}`);
    console.error(`👉 TIP: Make sure your current IP address is on your MongoDB Atlas IP whitelist (0.0.0.0/0 recommended for development): https://cloud.mongodb.com`);
    // Do not crash server so other routes and helpful error messages can still be served
  }
};

export default connectDB;
