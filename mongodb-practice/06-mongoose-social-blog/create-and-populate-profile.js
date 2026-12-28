import mongoose from "mongoose";
import connectDB from "./db.js";
import User from "./models/User.js";
import Profile from "./models/Profile.js";

async function createProfile() {
  try {
    await connectDB();

    const user = await User.findOne({
      email: "aditi@sharma.com",
    });

    if (!user) {
      throw new Error("User not found");
    }

    const profile = new Profile({
      bio: "It's all good man :)",
      city: "Latur",
      user: user._id,
    });

    await profile.save();

    const populatedProfile = await Profile.findById(profile._id).populate(
      "user",
    );

    console.log(populatedProfile.toJSON());
  } catch (error) {
    console.log("Error: ", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createProfile();
