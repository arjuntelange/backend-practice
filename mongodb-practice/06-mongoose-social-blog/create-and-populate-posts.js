import mongoose from "mongoose";
import connectDB from "./db.js";
import User from "./models/User.js";
import Post from "./models/Post.js";

async function createPost() {
  try {
    await connectDB();

    const user = await User.findOne({
      email: "aditi@sharma.com",
    });

    if (!user) {
      throw new Error("User not found");
    }

    // await Post.insertMany([
    //   {
    //     title: "A Quiet Evening in Pune",
    //     content:
    //       "I spent the evening watching the sunset over Pune. The calm view helped me slow down and appreciate the little moments.",
    //     author: user._id,
    //   },
    //   {
    //     title: "Small Steps, Big Dreams",
    //     content:
    //       "I’m learning to build things one step at a time. Every small project teaches me something new and brings me closer to my goals.",
    //     author: user._id,
    //   },
    // ]);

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

createPost();
