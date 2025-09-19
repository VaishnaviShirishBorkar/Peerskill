"use server"
import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  console.log("mongouri: ",mongoUri);
  

  if (!mongoUri) {
    throw new Error("❌ MONGO_URI not set in environment variables");
  }

  try {
    await mongoose.connect(mongoUri, {
    dbName: "peerskill",
  });
  } catch (error) {
    console.log(error);
  }
};
