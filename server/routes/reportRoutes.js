
import express from "express";
import multer from "multer";
import ImageKit from "@imagekit/nodejs";
import Report from "../models/Report.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 8 * 1024 * 1024,
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG, and WEBP images are allowed."));
        }
    },
});

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const validCategories = [
    "Garbage & Sanitation",
    "Water & Drainage",
    "Roads & Infrastructure",
    "Electricity & Streetlights",
    "Air, Noise & Environment",
    "Public Spaces & Facilities",
    "Traffic & Public Safety",
    "Water Supply & Civic Services",
    "Other",
];

router.post("/", protect, upload.single("image"), async (req, res) => {
    let uploadedFileId;

    try {
        const {
            description,
            category,
            severity,
            aiSummary,
            aiReason,
            aiWarnings,
            location,
            area,
            city,
            state,
            lat,
            lng,
        } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a report image.",
            });
        }

        if (
            !description?.trim() ||
            !validCategories.includes(category) ||
            !["Low", "Medium", "High"].includes(severity) ||
            !location?.trim() ||
            !Number.isFinite(Number(lat)) ||
            !Number.isFinite(Number(lng)) ||
            Number(lat) < -90 ||
            Number(lat) > 90 ||
            Number(lng) < -180 ||
            Number(lng) > 180
        ) {
            return res.status(400).json({
                message: "Please provide valid report details.",
            });
        }

        const imageData = req.file.buffer.toString("base64");

        const uploadedImage = await imagekit.files.upload({
            file: imageData,
            fileName: `civicsense-${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`,
        });

        uploadedFileId = uploadedImage.fileId;

        const report = await Report.create({
            title: category,
            description: description.trim(),
            imageUrl: uploadedImage.url,
            imageFileId: uploadedImage.fileId,
            category,
            severity,
            aiSummary: aiSummary || "",
            aiReason: aiReason || "",
            aiWarnings: Array.isArray(aiWarnings)
                ? aiWarnings
                : [],
            location: location.trim(),
            area: area || "Unknown location",
            city: city || "Unknown",
            state: state || "",
            lat: Number(lat),
            lng: Number(lng),
            user: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Civic report submitted successfully.",
            report,
        });
    } catch (error) {
        console.error("Report creation failed:", error.message);

        // If MongoDB save fails after image upload, clean up the uploaded image.
        if (uploadedFileId) {
            try {
                await imagekit.files.delete(uploadedFileId);
            } catch (deleteError) {
                console.error(
                    "Image cleanup failed:",
                    deleteError.message
                );
            }
        }

        return res.status(500).json({
            message: "Could not submit the report. Please try again.",
        });
    }
});

export default router;
