
import { sendEmail } from "../services/emailservices.js";
import connect from "../schema/model.js";
import bcrypt from "bcrypt";
import fs from "fs";
import { uploadImage } from "../utils/upload.js";

export default async function add(req, res, next) {
    let filePath = null;

    try {
        const { name, email, password } = req.body;

        // 1. Clean input
        const cleanName = name?.trim();
        const cleanEmail = email?.trim().toLowerCase();

        // 2. Check existing user
        const existingUser = await connect.findOne({
            email: cleanEmail
        });

        if (existingUser) {
            const error = new Error("Email is already registered");
            error.statusCode = 409;
            throw error;
        }

        // 3. Create admin if not exists
        const checkAdmin = await connect.findOne({
            role: "admin"
        });

        if (!checkAdmin) {
            if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN) {
                throw new Error("Admin credentials are not configured");
            }

            const adminPassword = await bcrypt.hash(
                process.env.ADMIN_PASSWORD,
                10
            );

            await connect.create({
                name: "gyana",
                email: process.env.ADMIN.trim().toLowerCase(),
                password: adminPassword,
                role: "admin"
            });

            console.log("Admin created successfully");
        }

        // 4. Check profile image
        const file = req.file;

        if (!file) {
            const error = new Error("Profile image is required");
            error.statusCode = 400;
            throw error;
        }

        filePath = file.path;

        // 5. Upload image
        const imageResult = await uploadImage(
            filePath,
            "profile_images"
        );

        if (!imageResult?.secure_url) {
            throw new Error("Failed to upload profile image");
        }

        // 6. Hash password
        const hashpass = await bcrypt.hash(password, 10);

        // 7. Create user
        const user = await connect.create({
            name: cleanName,
            email: cleanEmail,
            password: hashpass,
            profileImage: imageResult.secure_url,
            role: "user"
        });

        console.log("User created:", user.email);

        // 8. Delete local image
        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        filePath = null;

        // 9. Send welcome email
        try {
            await sendEmail({
                to: user.email,
                username: user.name
            });
        } catch (emailError) {
            console.error("Welcome email failed:", emailError.message);
        }

        // 10. Success response
        return res.status(201).json({
            success: true,
            message: "Signup successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profileImage: user.profileImage,
                role: user.role
            }
        });

    } catch (error) {

        // Cleanup temporary image
        if (filePath) {
            try {
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            } catch (fileError) {
                console.error("File cleanup failed:", fileError.message);
            }
        }

        // Forward error to global handler
        return next(error);
    }
}
