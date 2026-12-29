import mongoose from "mongoose";
import connectDB from "./db.js";
import User from "./models/User.js";
import Profile from "./models/Profile.js";
import Post from "./models/Post.js";

async function createProfileAndPosts() {
  try {
    await connectDB();

    const user = await User.findOne({
      email: "vidya@ghavane.com",
    });

    const profile = new Profile({
      bio: "Time doesn't heal anything :)",
      city: "Solapur",
      user: user._id,
    });

    await profile.save();

    await Post.insertMany([
      {
        title: "A Sunday Worth Remembering",
        content:
          "A slow morning, a new place to explore, and no rush to be anywhere else. Sometimes that’s all you need.",
        author: user._id,
      },
      {
        title: "Stories in Every Street",
        content:
          "Every street has its own rhythm and every person carries a story. I love noticing the small details along the way.",
        author: user._id,
      },
    ]);

    const populatedProfile = await Profile.findById(profile._id).populate(
      "user",
    );
    console.log(populatedProfile.toJSON());

    const populatedPosts = await Post.find({
      author: user._id,
    }).populate("author");
    console.log(populatedPosts.map((post) => post.toJSON()));
  } catch (error) {
    console.log("Error: ", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createProfileAndPosts();
