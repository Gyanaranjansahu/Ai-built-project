import { Router } from "express";
import checkAuth from "../middleware/authmiddleware.js";
import checkAdmin from "../middleware/RoleAuthMiddleware.js";
import getAdmin from "../controller/adminData.js";
import Admin from "../controller/AdminDashboard.js";

const AdminAccess = Router();

AdminAccess.get("/", checkAuth, checkAdmin, getAdmin);

AdminAccess.get(
    "/users",
    checkAuth,
    checkAdmin,
    Admin.UserManagement
);

AdminAccess.patch(
    "/users/:userId/block",
    checkAuth,
    checkAdmin,
    Admin.setUserBlocked
);

AdminAccess.get(
    "/activity",
    checkAuth,
    checkAdmin,
    Admin.Activity
);

AdminAccess.get(
    "/average-ats",
    checkAuth,
    checkAdmin,
    Admin.averageAts
);

AdminAccess.get(
    "/total-analysis",
    checkAuth,
    checkAdmin,
    Admin.totalResumeAnalysis
);

export default AdminAccess;
