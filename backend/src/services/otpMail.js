
import transporter from "../config/mailer.js";

export async function sendOtp({ to, username = "User", otp, time }) {

    const info = await transporter.sendMail({
        from: `"AI Resume Analyzer" <${process.env.EMAIL_USER}>`,
        to,

        subject: "Your OTP Verification Code",

        html: `
            <div style="font-family: Arial; padding: 20px;">
                <h2>Hello ${username},</h2>

                <p>Your OTP verification code is:</p>

                <h1 style="letter-spacing: 5px;">
                    ${otp}
                </h1>

                <p>This OTP expires in ${time}.</p>

                <p>Please do not share this OTP with anyone.</p>
            </div>
        `
    });

    return {
        success: true,
        messageId: info.messageId
    };
}
