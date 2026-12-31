import readline from "node:readline/promises";
import mongoose from "mongoose";
import connectDB from "./db.js";
import Post from "./models/Post.js";
import User from "./models/User.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let choice;

try {
  await connectDB();

  do {
    console.log("\n****** Social Blog Menu ******");
    console.log("1. List posts with authors");
    console.log("2. Create a post");
    console.log("3. Update a post by ID");
    console.log("4. Delete a post by ID");
    console.log("5. Exit");

    choice = (await rl.question("Enter your choice: ")).trim();

    switch (choice) {
      case "1": {
        const posts = await Post.find().populate("author");

        if (posts.length === 0) {
          console.log("No posts found.");
        } else {
          console.log(posts.map((post) => post.toJSON()));
        }

        break;
      }

      case "2": {
        const userEmail = await rl.question("Enter the author's email: ");
        const user = await User.findOne({ email: userEmail.trim() });

        if (!user) {
          console.log("No user found with that email.");
          break;
        }

        const postTitle = await rl.question("Enter the post title: ");
        const postContent = await rl.question("Enter the post content: ");

        const createdPost = await Post.create({
          title: postTitle,
          content: postContent,
          author: user._id,
        });

        const populatedPost = await Post.findById(createdPost._id).populate(
          "author",
        );

        console.log("Post created:");
        console.log(populatedPost.toJSON());
        break;
      }

      case "3": {
        const postId = await rl.question("Enter the post ID to update: ");
        const newTitle = await rl.question("Enter the new title: ");
        const newContent = await rl.question("Enter the new content: ");

        const updateResult = await Post.updateOne(
          { _id: postId.trim() },
          { $set: { title: newTitle, content: newContent } },
          { runValidators: true },
        );

        if (updateResult.matchedCount === 0) {
          console.log("No post found with that ID.");
        } else {
          console.log("Posts updated:", updateResult.modifiedCount);
        }

        break;
      }

      case "4": {
        const postId = await rl.question("Enter the post ID to delete: ");

        const deleteResult = await Post.deleteOne({
          _id: postId.trim(),
        });

        if (deleteResult.deletedCount === 0) {
          console.log("No post found with that ID.");
        } else {
          console.log("Post deleted.");
        }

        break;
      }

      case "5":
        console.log("Exiting...");
        break;

      default:
        console.log("Invalid input. Enter a number from 1 to 5.");
    }
  } while (choice !== "5");
} catch (error) {
  console.error("Operation failed:", error.message);
  process.exitCode = 1;
} finally {
  rl.close();
  await mongoose.disconnect();
}
