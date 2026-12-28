import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  bio: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
});

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;
