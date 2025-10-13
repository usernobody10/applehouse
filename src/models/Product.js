import { Schema, model, models } from "mongoose";

const productSchema = new Schema(
  {
    name: String,
    description: String,
    price: Number,
    stock: {
      type: String,
      default: "0",
      min: 0,
    },
    category: String,
    author: String,
    colors: [String],
    storages: [String],
    specifications: [
      {
        key: String,
        value: String,
      },
    ],
    images: [String],
    descriptionImages: [String],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    user_ratings: [
      {
        userId: {
          type: Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        rating: {
          type: Number,
          required: true,
          min: 1,
          max: 5,
        },
        review: {
          type: String,
          required: false,
          maxlength: [500, "La reseña no puede exceder 500 caracteres"],
          default: "",
        },
        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

export default models.Product || model("Product", productSchema);
