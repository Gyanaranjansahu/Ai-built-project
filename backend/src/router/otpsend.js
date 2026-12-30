
import express from "express";
import { rateLimit } from "express-rate-limit";

import generateOtp from "../controller/OtpGenerate.js";
import verifyotp from "../controller/Otpverify.js";
import ForgetPassword from "../controller/ForgetPassword.js";

const OTP = express.Router();

// 1. OTP generation limiter
const LimiterForotp = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 3,
    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many OTP requests. Try again after some time."
    },

    statusCode: 429
});

// 2. OTP verification limiter
const LimiterForVerify = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many verification attempts. Try again later."
    },

    statusCode: 429
});

// Generate OTP
OTP.post(
    "/forgetPassword",
    LimiterForotp,
    generateOtp
);

// Verify OTP
OTP.post(
    "/verifyOtp",
    LimiterForVerify,
    verifyotp
);

OTP.post("/resetPassword", ForgetPassword);

export default OTP;
