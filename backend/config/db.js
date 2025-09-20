import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(`db connected`);
  } catch (error) {
    console.log("mongodb connection error");
    return `Internal server error`;
  }
};
