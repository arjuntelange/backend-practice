import mongoose from "mongoose";
import User from "./models/User.js";
import connectDB from "./db.js";

async function validation() {
  try {
    await connectDB();

    const user = new User({
      name: "Pooja Tomar",
      email: "pooja@tomar.com",
      role: "admin",
    });

    await user.save();
  } catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

validation();

// Connected to MongoDB
// Error: User validation failed: name: Path `name` (`A`, length 1) is shorter than the minimum allowed length (2).

// Connected to MongoDB
// Error: User validation failed: email: Path `email` is required.

// Connected to MongoDB
// Error: User validation failed: role: `admin` is not a valid enum value for path `role`.