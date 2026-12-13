import mongoose, { Document } from "mongoose";
import imageSchema from "./image.model";
import { IImage } from "../types/global.types";

// name , description , image
//* interface
interface ICategoryDocument extends Document {
  name: string;
  description: string;
  image: IImage;
}

//* schema
const categorySchema = new mongoose.Schema<ICategoryDocument>(
  {
    name: {
      type: String,
      required: [true, "category name is required"],
      unique: [true, "category already exists with given name"],
      minlength: [3, "name must contain at least 3 characters"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "category description is required"],
      minlength: [10, "description must contain at least 3 characters"],
      trim: true,
    },
    image: {
      type: imageSchema,
      required: [true, "image is required"],
    },
  },
  { timestamps: true },
);

//* model
const Category = mongoose.model<ICategoryDocument>("category", categorySchema);
export default Category;
