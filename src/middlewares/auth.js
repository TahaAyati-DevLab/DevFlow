const userModel = require("./../models/User.js");
const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {
    try {
        const token = req.cookies?.["Access-Token"];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please log in to continue."
            });
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET);

        const userID = payload.userID;

        const user = await userModel.findById(userID);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found. Please log in again."
            });
        }

        req.user = user;
        next();

    } catch (err) {
        if (err.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Your session has expired. Please log in again."
            });
        }

        if (err.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token. Please log in again."
            });
        }

        next(err);
    }
};