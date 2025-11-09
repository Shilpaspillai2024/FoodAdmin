import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
  name: string;
  categoryId: mongoose.Types.ObjectId;
  price: number;
  status: "active" | "inactive";
}

const ProductSchema: Schema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>("Product", ProductSchema);
