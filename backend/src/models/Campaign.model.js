import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
    },

    jobProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobProfile",
      required: true,
    },

    template: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmailTemplate",
      default: null,
    },

    contacts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contact",
      },
    ],

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "draft",
        "generating",
        "awaiting_approval",
        "approved",
        "scheduled",
        "running",
        "paused",
        "completed",
        "cancelled",
      ],
      default: "draft",
    },

    approval: {
      approved: {
        type: Boolean,
        default: false,
      },
      approvedAt: Date,
    },

    scheduledAt: Date,

    stats: {
      total: { type: Number, default: 0 },
      pending: { type: Number, default: 0 },
      sent: { type: Number, default: 0 },
      failed: { type: Number, default: 0 },
      skipped: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Campaign", campaignSchema);
