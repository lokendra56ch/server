import mongoose, { Document } from "mongoose";

enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}

interface IUser extends Document {
  full_name: string;
  email: string;
  password: string;
  role: Role;
  profile_image?: string;
}

//* user schema
const userSchema = new mongoose.Schema<IUser>({}, { timestamps: true });

//* model
const User = mongoose.model<IUser>("user", userSchema);
export default User;
