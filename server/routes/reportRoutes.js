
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
// Get all public civic reports

router.get("/", async (req, res) => {
    try {
        const reports = await Report.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            reports,
        });
    } catch (error) {
        console.error("Fetching reports failed:", error.message);

        return res.status(500).json({
            message: "Could not fetch reports.",
        });
    }
});

// Download a report image as an attachment
router.get("/:id/download", async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found.",
            });
        }

        if (!report.imageUrl) {
            return res.status(404).json({
                message: "Report image not found.",
            });
        }

        const imageResponse = await fetch(report.imageUrl);

        if (!imageResponse.ok) {
            return res.status(502).json({
                message: "Could not retrieve the report image.",
            });
        }

        const contentType =
            imageResponse.headers.get("content-type") || "";

        if (!contentType.startsWith("image/")) {
            return res.status(502).json({
                message: "The requested file is not an image.",
            });
        }

        const extension =
            contentType.includes("png") ? "png" :
                contentType.includes("webp") ? "webp" :
                    contentType.includes("gif") ? "gif" : "jpg";

        const imageBuffer = Buffer.from(
            await imageResponse.arrayBuffer()
        );

        res.setHeader("Content-Type", contentType);
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="civicsense-${report._id}.${extension}"`
        );

        return res.send(imageBuffer);
    } catch (error) {
        console.error("Image download failed:", error.message);

        return res.status(500).json({
            message: "Could not download the report image.",
        });
    }
});


router.patch("/:id/like", protect, async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found.",
            });
        }

        const userId = req.user._id.toString();

        const likedBy = report.likedBy || [];

        const alreadyLiked = likedBy.some(
            id => id.toString() === userId
        );

        if (alreadyLiked) {
            report.likedBy = report.likedBy.filter(
                id => id.toString() !== userId
            );

            report.likes = Math.max(0, report.likes - 1);
        } else {
            report.likedBy.push(req.user._id);
            report.likes += 1;
        }

        await report.save();

        return res.status(200).json({
            success: true,
            liked: !alreadyLiked,
            likes: report.likes,
        });
    } catch (error) {
        console.error("Like update failed:", error.message);

        return res.status(500).json({
            message: "Could not update like. Please try again.",
        });
    }
});


router.delete("/:id", protect, async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found."
            });
        }

        // Only the report owner can delete it.
        if (report.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You can only delete your own reports."
            });
        }

        // Delete the report from MongoDB.
        await report.deleteOne();

        // Delete the uploaded image from ImageKit, if available.
        if (report.imageFileId) {
            try {
                await imagekit.files.delete(report.imageFileId);
            } catch (imageError) {
                console.error(
                    "ImageKit cleanup failed:",
                    imageError.message
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: "Report permanently deleted."
        });
    } catch (error) {
        console.error("Report deletion failed:", error.message);

        return res.status(500).json({
            message: "Could not delete the report."
        });
    }
});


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
