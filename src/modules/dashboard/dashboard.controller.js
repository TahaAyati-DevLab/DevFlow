
const userModel = require("./../../models/User.js");

exports.getDashboard = async (req, res, next) => {
    try {
        const userID = req.user._id;

        const user = await userModel
            .findById(userID)
            .select("-password -__v");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: user
        });

    } catch (err) {
        next(err);
    }
};
