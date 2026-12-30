import connect from "../schema/model.js";

export default async function getAllUser(req, res, next) {
    try {
        const allUser = await connect
            .find({})
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            totalUsers: allUser.length,
            users: allUser
        });

    } catch (error) {
        next(error);
    }
}