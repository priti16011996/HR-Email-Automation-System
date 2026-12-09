import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    name: {
      type: String,
      trim: true,
      default: "",
    },

    company: {
      type: String,
      trim: true,
      default: "",
    },

    designation: {
      type: String,
      trim: true,
      default: "",
    },

    sourceFile: String,

    verificationStatus: {
      type: String,
      enum: ["unverified", "valid_format", "verified", "invalid"],
      default: "unverified",
    },

    status: {
      type: String,
      enum: ["active", "unsubscribed", "blocked"],
      default: "active",
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  },
);

contactSchema.index({ owner: 1, email: 1 }, { unique: true });

export default mongoose.model("Contact", contactSchema);
