import mongoose from "mongoose";
const { Schema, model } = mongoose;
export const User = model(
  "User",
  new Schema(
    {
      name: { type: String, required: true },
      email: { type: String, unique: true, required: true },
      hash: { type: String, required: true },
      version: { type: Number, default: 0 },
    },
    { timestamps: true },
  ),
);
const schema = new Schema(
  {
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    type: String,
    region: String,
    provider: String,
    status: String,
    monthlyCost: Number,
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, obj) => {
        obj.id = String(obj._id);
        delete obj._id;
        delete obj.owner;
        delete obj.__v;
        return obj;
      },
    },
  },
);
schema.index({ owner: 1, createdAt: -1 });
export const Resource = model("Resource", schema);
