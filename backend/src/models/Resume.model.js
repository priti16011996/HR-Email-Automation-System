import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    jobProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobProfile",
      default: null,
    },

    fileName: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    storageKey: String,

    mimeType: {
      type: String,
      enum: ["application/pdf"],
      default: "application/pdf",
    },

    fileSize: Number,

    extractedText: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Resume", resumeSchema);
