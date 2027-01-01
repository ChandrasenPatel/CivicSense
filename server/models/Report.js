
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        imageUrl: {
            type: String,
            required: true,
        },
        imageFileId: {
            type: String,
            default: "",
        },
        category: {
            type: String,
            required: true,
        },
        severity: {
            type: String,
            enum: ["Low", "Medium", "High"],
            required: true,
        },
        aiSummary: {
            type: String,
            default: "",
        },
        aiReason: {
            type: String,
            default: "",
        },
        aiWarnings: {
            type: [String],
            default: [],
        },
        location: {
            type: String,
            required: true,
        },
        area: {
            type: String,
            default: "Unknown location",
        },
        city: {
            type: String,
            default: "Unknown",
        },
        state: {
            type: String,
            default: "",
        },
        lat: {
            type: Number,
            required: true,
        },
        lng: {
            type: Number,
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        status: {
            type: String,
            default: "Submitted",
        },
        likes: {
            type: Number,
            default: 0,
        },
        likedBy: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        comments: {
            type: Number,
            default: 0,
        },
        shares: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;
