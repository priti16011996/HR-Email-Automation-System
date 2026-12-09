import mongoose from "mongoose";

const gmailAccountSchema = new mongoose.Schema(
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
    },

    provider: {
      type: String,
      enum: ["gmail"],
      default: "gmail",
    },

    encryptedAccessToken: String,
    encryptedRefreshToken: String,

    tokenExpiresAt: Date,

    isConnected: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("GmailAccount", gmailAccountSchema);
