import mongoose from "mongoose";
import User from "./models/User.js";
import connectDB from "./db.js";

async function createUser() {
  try {
    await connectDB();

    const user = new User({
      name: "Aditi Sharma",
      email: "aditi@sharma.com",
    });

    await user.save();
  } catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createUser();
