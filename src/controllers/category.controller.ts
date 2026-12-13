import Category from "../models/category.model";
import AppError from "../utils/appError.utils";
import { catchAsync } from "../utils/catchAsync.utils";
import {
  deleteFileFormCloudinary,
  uploadFileToCloudinary,
} from "../utils/cloudinary.utils";
import sendResponse from "../utils/sendResponse.utils";

const folder = "/categories";

//* get all
export const getAll = catchAsync(async (req, res) => {
  const filter = {};

  const categories = await Category.find(filter);

  //* send success response
  sendResponse(res, {
    message: "categories fetched",
    data: categories,
    statusCode: 200,
  });
});

//* get by id
export const getById = catchAsync(async (req, res) => {
  const { id } = req.params;

  const category = await Category.findOne({ _id: id });

  if (!category) throw new AppError("category not found", 404);

  //* send success response
  sendResponse(res, {
    message: "category fetched",
    data: category,
    statusCode: 200,
  });
});

//* create
export const create = catchAsync(async (req, res) => {
  const { name, description } = req.body;
  const file = req.file;

  if (!file) {
    throw new AppError("category image is required", 400);
  }

  const category = new Category({ name, description });

  //* upload image
  // category.image = file.path;
  const { path, public_id } = await uploadFileToCloudinary(file, folder);
  category.image = {
    path,
    public_id,
  };

  //* save category
  await category.save();

  sendResponse(res, {
    message: `category: ${category.name} created`,
    statusCode: 201,
    data: category,
  });
});

//* update
export const update = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  const file = req.file;

  const category = await Category.findOne({ _id: id });
  if (!category) throw new AppError("category not found", 404);

  if (name) category.name = name;
  if (description) category.description = description;

  if (file) {
    //* upload new image
    const { path, public_id } = await uploadFileToCloudinary(file, folder);
    //* delete old image
    await deleteFileFormCloudinary(category.image.public_id);

    //* replace old by new image
    category.image = {
      path,
      public_id,
    };
  }
  //* save category
  await category.save();

  //* send success response
  sendResponse(res, {
    message: "category updated",
    data: category,
    statusCode: 200,
  });
});

//* delete
export const remove = catchAsync(async (req, res) => {
  const { id } = req.params;

  const category = await Category.findOne({ _id: id });
  if (!category) throw new AppError("category not found", 404);

  //* delete  image
  await deleteFileFormCloudinary(category.image.public_id);

  //* delete category
  await category.deleteOne();

  //* send success response
  sendResponse(res, {
    message: "category deleted",
    data: null,
    statusCode: 200,
  });
});
