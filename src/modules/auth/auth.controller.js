const userModel = require("./../../models/User.js")
const jwt = require("jsonwebtoken")
const refreshTokenModel = require("./../../models/RefreshToken.js")

exports.register = async (req, res, next) => {
    try {
        const { name, username, email, password } = req.body

        const isUserExist = await userModel.findOne({ $or: [{ username, email }] })
        if (isUserExist) {
            return res.status(409).json({ message: "This username or email is already taken." })
        }

        const role = (await userModel.countDocuments()) === 0 ? "ADMIN" : "CONTRIBUTOR"

        const user = new userModel({
            name,
            username,
            email,
            password,
            role
        })

        await user.save()

        const accessToken = jwt.sign({ userID: user._id }, process.env.JWT_SECRET, { expiresIn: "90d" })
        const refreshToken = await refreshTokenModel.createToekn(user);

        res.cookie("Access-Token", accessToken, { httpOnly: true, maxAge: 90 * 24 * 60 * 60 * 1000, secure: false, sameSite: "lax" })
        res.cookie("Refresh-Token", refreshToken, { httpOnly: true, maxAge: 90 * 24 * 60 * 60 * 1000, secure: false, sameSite: "lax" })

        return res.status(201).json({ message: "You have successfully registered." })
    } catch (err) {
        next(err)
    }
}