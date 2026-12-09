import mongoose from "mongoose";

const emailLogSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    campaign: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
      required: true,
    },

    contact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contact",
      required: true,
    },

    recipient: {
      type: String,
      required: true,
      lowercase: true,
    },

    subject: {
      type: String,
      default: "",
    },

    body: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "draft",
        "awaiting_approval",
        "approved",
        "queued",
        "sent",
        "failed",
        "bounced",
        "replied",
        "skipped",
      ],
      default: "draft",
    },

    aiProvider: {
      type: String,
      enum: ["openai", "gemini", "none"],
      default: "none",
    },

    attempts: {
      type: Number,
      default: 0,
    },

    providerMessageId: String,
    errorMessage: String,
    sentAt: Date,
    approvedAt: Date,
  },
  {
    timestamps: true,
  },
);

emailLogSchema.index({ campaign: 1, contact: 1 }, { unique: true });

export default mongoose.model("EmailLog", emailLogSchema);
