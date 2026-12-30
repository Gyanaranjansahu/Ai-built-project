
import connect from "../schema/model.js";
import interviewReportModel from "../schema/interview.model.js";
import mongoose from "mongoose";

class Admin {

    // 1. User Management
    static UserManagement = async (req, res, next) => {
        try {
            const users = await connect.find({})
                .select("-password")
                .sort({ createdAt: -1 });

            return res.status(200).json({
                success: true,
                totalUsers: users.length,
                users
            });

        } catch (error) {
            next(error);
        }
    };


    // 2. Activity
    static Activity = async (req, res, next) => {
        try {
            const totalUsers = await connect.countDocuments();

            const totalAnalyses =
                await interviewReportModel.countDocuments();

            const blockedUsers = await connect.countDocuments({
                isBlocked: true
            });

            return res.status(200).json({
                success: true,
                totalUsers,
                totalAnalyses,
                blockedUsers
            });

        } catch (error) {
            next(error);
        }
    };


    // 3. Average ATS / Match Score
    static averageAts = async (req, res, next) => {
        try {
            const result = await interviewReportModel.aggregate([
                {
                    $group: {
                        _id: null,
                        averageScore: {
                            $avg: "$matchScore"
                        }
                    }
                }
            ]);

            return res.status(200).json({
                success: true,
                averageScore: Number(
                    (result[0]?.averageScore || 0).toFixed(2)
                )
            });

        } catch (error) {
            next(error);
        }
    };


    // 4. Total Resume Analysis
    static totalResumeAnalysis = async (req, res, next) => {
        try {
            const total =
                await interviewReportModel.countDocuments();

            return res.status(200).json({
                success: true,
                totalResumeAnalysis: total
            });

        } catch (error) {
            next(error);
        }
    };

    static setUserBlocked = async (req, res, next) => {
        try {
            const { userId } = req.params;
            const { isBlocked } = req.body;

            if (!mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).json({ success: false, message: "Invalid user ID" });
            }
            if (typeof isBlocked !== "boolean") {
                return res.status(400).json({ success: false, message: "isBlocked must be true or false" });
            }
            if (String(req.user.id) === String(userId)) {
                return res.status(400).json({ success: false, message: "You cannot block your own admin account" });
            }

            const user = await connect.findById(userId);
            if (!user) {
                return res.status(404).json({ success: false, message: "User not found" });
            }
            if (user.role === "admin") {
                return res.status(403).json({ success: false, message: "Admin accounts cannot be blocked here" });
            }

            user.isBlocked = isBlocked;
            await user.save();

            const safeUser = user.toObject();
            delete safeUser.password;
            return res.status(200).json({
                success: true,
                message: isBlocked ? "User blocked successfully" : "User unblocked successfully",
                user: safeUser,
            });
        } catch (error) {
            next(error);
        }
    };

}

export default Admin;
