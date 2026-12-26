import mongoose from "mongoose";

async function connectDB() {
  await mongoose.connect("mongodb://127.0.0.1:27017/social_blog_mongoose");
  console.log("Connected to MongoDB");
}

export default connectDB;
