import mongoose, { Document } from "mongoose";
import { IImage } from "../types/global.types";
import imageSchema from "./image.model";
// name , description , logo

interface IBrandDocument extends Document {
  name: string;
  description: string;
  logo: IImage;
}

const brandSchema = new mongoose.Schema<IBrandDocument>(
  {
    name: {
      type: String,
      required: [true, "brand name is required"],
      unique: [true, "brand already exists with given name"],
      minlength: [2, "name must contain at least 2 characters"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "brand description is required"],
      minlength: [10, "description must contain at least 3 characters"],
      trim: true,
    },
    logo: {
      type: imageSchema,
      required: [true, "logo is required"],
    },
  },
  { timestamps: true },
);

//*model
const Brand = mongoose.model<IBrandDocument>("brand", brandSchema);
export default Brand;
