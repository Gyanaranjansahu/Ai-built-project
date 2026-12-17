
import transporter from "../config/mailer.js";

export async function sendEmail({ to, username = "User" }) {
  try {
    const info = await transporter.sendMail({
      from: `"AI Resume Analyzer" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Welcome to AI Resume Analyzer",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #333; line-height: 1.6;">

          <h2 style="color: #2563eb; margin-bottom: 20px;">
            Welcome to AI Resume Analyzer!
          </h2>

          <p>Hello ${username},</p>

          <p>
            Thank you for joining AI Resume Analyzer.
            We're happy to have you on our platform.
          </p>

          <p>
            Our platform helps you analyze your resume,
            understand your skills, and improve your career opportunities.
          </p>

          <p>
            We hope you have a great experience using our application.
          </p>

          <p style="margin-top: 30px;">
            Best regards,<br />
            <strong>AI Resume Analyzer Team</strong>
          </p>

          <hr style="border: none; border-top: 1px solid #e5e7eb; margin-top: 30px;" />

          <p style="font-size: 12px; color: #888;">
            This is an automated email. Please do not reply to this message.
          </p>

        </div>
      `,
    });

    return {
      success: true,
      messageId: info.messageId,
    };

  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
}
