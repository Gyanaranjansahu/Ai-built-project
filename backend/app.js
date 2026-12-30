import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dns from "dns";
import bcrypt from "bcrypt";
import User from "./src/schema/model.js";
// Database
import connectDB from "./src/config/database.js";
// Mailer
import "./src/config/mailer.js";

// Routes
import signup from "./src/router/authrouter.js";
import Login from "./src/router/loginroute.js";
import LogoutRoute from "./src/router/logoutroute.js";
import userRoute from "./src/router/userroute.js";
import interviewRouter from "./src/router/interview.js";
import profileRouter from "./src/router/profile.js";
import AdminAccess from "./src/router/adminrouter.js";
import globalErrorHandler from "./src/GlobalError.js";
import OTP from "./src/router/otpsend.js";

const app = express();


// Allowed Origins List (Evaluates env variables + fallbacks)
const allowedOrigins = [
  process.env.FRONT_END,
  "https://ai-resume-analyzer-app-five.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174"
].filter(Boolean); // Clean out undefined/empty variables

dns.setServers(["8.8.8.8", "8.8.4.4"]);
await connectDB();
// Provision the configured admin on startup so existing databases do not
// depend on a future user signup to create the first administrator.
if (process.env.ADMIN && process.env.ADMIN_PASSWORD) {
  try {
    const adminEmail = process.env.ADMIN.trim().toLowerCase();
    const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    const configuredAccount = await User.findOne({ email: adminEmail });
    if (configuredAccount) {
      configuredAccount.role = "admin";
      configuredAccount.password = adminPassword;
      await configuredAccount.save();
    } else {
      await User.create({
        name: "Administrator",
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
    }
    console.log("Configured admin account is ready");
  } catch (error) {
    console.error("Admin account initialization failed:", error.message);
  }
}
// Middlewares
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, Postman, server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS policy error: Origin ${origin} is not allowed`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server is running successfully 🚀",
  });
});

// Authentication Routes
app.use("/api/auth", signup);
app.use("/api/auth", Login);
app.use("/api/auth", LogoutRoute);
app.use("/api/auth", userRoute);
app.use("/api/auth", OTP)
// Interview Routes
app.use("/api/interview", interviewRouter);

app.use("/api/profile", profileRouter);

app.use("/api/admin", AdminAccess);

app.use(globalErrorHandler)

export default app;
