
import connect from "../schema/model.js";
import bcrypt from "bcrypt";
import otpCreate from "../schema/otp.js";
import { sendOtp } from "../services/otpMail.js";
import { randomInt } from "crypto";

export default async function generateOtp(req, res, next) {
    try {
        const { email } = req.body;

        // 1. Validate email
        if (!email) {
            const error = new Error("Email is required");
            error.statusCode = 400;
            throw error;
        }

        // 2. Check user
        const user = await connect.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            const error = new Error("Account not found");
            error.statusCode = 404;
            throw error;
        }

        // 3. Generate secure 5-digit OTP
        const otp = String(randomInt(10000, 100000));

        // 4. Set expiration (5 minutes)
        const expireTime = new Date(Date.now() + 5 * 60 * 1000);

        // 5. Hash OTP
        const hashOtp = await bcrypt.hash(otp, 10);

        // 6. Remove previous OTP
        await otpCreate.deleteMany({ userId: user._id });

        // 7. Store new OTP
        const store = await otpCreate.create({
            userId: user._id,
            otp: hashOtp,
            expireAt: expireTime
        });

        // 8. Send OTP email
        try {
            await sendOtp({
                to: user.email,
                username: user.name,
                otp,
                time: "5 minutes"
            });
        } catch (emailError) {
            await otpCreate.deleteOne({ _id: store._id });
            throw emailError;
        }

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully to your email"
        });

    } catch (error) {
        next(error);
    }
}
