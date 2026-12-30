import connect from "../schema/model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default async function ForgetPassword(req, res, next) {
    try {
        const { email, newPassword, confirmPassword } = req.body;
        const resetToken = req.headers.authorization?.replace(/^Bearer\s+/i, "");

        // 1. Validate input
        if (!email || !newPassword || !confirmPassword) {
            const error = new Error("All fields are required");
            error.statusCode = 400;
            throw error;
        }

        // 2. Compare passwords
        if (newPassword !== confirmPassword) {
            const error = new Error("Passwords do not match");
            error.statusCode = 400;
            throw error;
        }

        // 3. Validate password length
        if (newPassword.length < 6) {
            const error = new Error("Password must be at least 6 characters");
            error.statusCode = 400;
            throw error;
        }

        // 4. Find user
        const user = await connect.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        if (!resetToken) {
            const error = new Error("Please verify your OTP first");
            error.statusCode = 401;
            throw error;
        }

        let decoded;
        try {
            const resetSecret = process.env.JWT_SECRET || process.env.SECRET_KEY;
            if (!resetSecret) throw new Error("Password reset token secret is not configured");
            decoded = jwt.verify(resetToken, resetSecret);
        } catch {
            const error = new Error("Your OTP verification has expired. Please verify again.");
            error.statusCode = 401;
            throw error;
        }
        if (decoded.purpose !== "password-reset" || String(decoded.id) !== String(user._id)) {
            const error = new Error("Invalid password reset verification");
            error.statusCode = 401;
            throw error;
        }

        // 6. Hash new password
        const hashpass = await bcrypt.hash(newPassword, 10);

        // 7. Update password
        user.password = hashpass;
        await user.save();

        // 8. Send response
        return res.status(200).json({
            success: true,
            message: "Password updated successfully. Please login again."
        });

    } catch (error) {
        next(error);
    }
}
