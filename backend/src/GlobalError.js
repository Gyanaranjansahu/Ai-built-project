
const globalErrorHandler = (err, req, res, next) => {

    let error = { ...err };
    error.message = err.message;

    // 1. Mongoose Validation Error
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(
            (item) => item.message
        );

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }

    // 2. Duplicate Email Error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];

        return res.status(409).json({
            success: false,
            message: `${field} already exists`
        });
    }

    // 3. Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid resource ID"
        });
    }

    // 4. Invalid JWT Token
    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({
            success: false,
            message: "Invalid token. Please login again."
        });
    }

    // 5. Expired JWT Token
    if (err.name === "TokenExpiredError") {
        return res.status(401).json({
            success: false,
            message: "Token expired. Please login again."
        });
    }

    // 6. Default Server Error
    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? "Internal server error"
            : err.message || "Something went wrong"
    });
};

export default globalErrorHandler;
