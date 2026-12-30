
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import otpCreate from "../schema/otp.js";
import connect from "../schema/model.js";

export default async function verifyotp(req, res, next) {
    try {
        const { email, otp } = req.body;

        // 1. Validate input
        if (!email || !otp) {
            const error = new Error("Email and OTP are required");
            error.statusCode = 400;
            throw error;
        }

        // 2. Find user
        const userExist = await connect.findOne({
            email: email.trim().toLowerCase()
        });

        if (!userExist) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        // 3. Find stored OTP
        const userOtp = await otpCreate.findOne({
            userId: userExist._id
        });

        if (!userOtp) {
            const error = new Error("OTP not found or already used");
            error.statusCode = 400;
            throw error;
        }

        // 4. Check expiration
        if (new Date(userOtp.expireAt).getTime() <= Date.now()) {
            await otpCreate.deleteOne({ _id: userOtp._id });

            const error = new Error("OTP has expired");
            error.statusCode = 400;
            throw error;
        }

        // 5. Compare OTP
        const verify = await bcrypt.compare(
            String(otp),
            userOtp.otp
        );

        if (!verify) {
            const error = new Error("Invalid OTP");
            error.statusCode = 400;
            throw error;
        }

        // The reset token must use the app's configured JWT secret. This app
        // already uses SECRET_KEY for login sessions; JWT_SECRET remains
        // supported when explicitly configured.
        const resetSecret = process.env.JWT_SECRET || process.env.SECRET_KEY;
        if (!resetSecret) {
            const error = new Error("Password reset token secret is not configured");
            error.statusCode = 500;
            throw error;
        }

        // Sign first so an OTP is not consumed if token creation fails.
        const resetToken = jwt.sign(
            {
                id: userExist._id,
                purpose: "password-reset"
            },
            resetSecret,
            {
                expiresIn: "5m"
            }
        );

        // Consume the OTP only after token creation succeeds.
        await otpCreate.deleteOne({ _id: userOtp._id });

        // 8. Success response
        return res.status(200).json({
            success: true,
            message: "OTP verification successful",
            resetToken
        });

    } catch (error) {
        next(error);
    }
}
