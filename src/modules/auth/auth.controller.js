const userModel = require("./../../models/User.js")
const jwt = require("jsonwebtoken")
const refreshTokenModel = require("./../../models/RefreshToken.js")
const { sendOTP } = require("./../../services/otp.service.js")
const EmailVerification = require("./../../models/EmailVerification.js")
const bcrypt = require("bcrypt")

exports.register = async (req, res, next) => {
    try {
        const { name, username, email, password } = req.body

        const isUserExist = await userModel.findOne({
            $or: [{ username }, { email }]
        })

        if (isUserExist) {
            return res.status(409).json({
                message: "This username or email is already taken."
            })
        }

        await sendOTP({
            name,
            username,
            email,
            password
        })

        return res.status(200).json({
            message: "Verification code sent to your email.",
            email
        })

    } catch (err) {
        next(err)
    }
}

exports.verifyEmail = async (req, res, next) => {
    try {
        const { email, code } = req.body

        const verification = await EmailVerification.findOne({
            email,
            code
        })


        if (!verification) {
            return res.status(400).json({
                message: "Invalid verification code."
            })
        }

        if (verification.expiresAt < new Date()) {
            await verification.deleteOne()

            return res.status(400).json({
                message: "Verification code has expired."
            })
        }

        const isUserExist = await userModel.findOne({
            $or: [
                { username: verification.username },
                { email: verification.email }
            ]
        })

        if (isUserExist) {
            await verification.deleteOne()

            return res.status(409).json({
                message: "Username or email is already taken."
            })
        }

        const user = await userModel.create({
            name: verification.name,
            username: verification.username,
            email: verification.email,
            password: verification.password,
            role: (await userModel.countDocuments()) === 0
                ? "ADMIN"
                : "CONTRIBUTOR"
        })

        const accessToken = jwt.sign(
            { userID: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        )

        const refreshToken = await refreshTokenModel.createToken(user)

        await verification.deleteOne()

        res.cookie("Access-Token", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        res.cookie("Refresh-Token", refreshToken.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: Number(process.env.REFRESH_TOKEN_EXPIRE || 30) * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            message: "Email verified and account created successfully.",
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email
            }
        })

    } catch (err) {
        next(err)
    }
}


exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "Invalid email or password."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(422).json({
                message: "Invalid email or password."
            });
        }

        const accessToken = jwt.sign(
            { userID: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );


        const refreshToken = await refreshTokenModel.createToken(user);


        res.cookie("Access-Token", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        });

        res.cookie("Refresh-Token", refreshToken.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge:
                Number(process.env.REFRESH_TOKEN_EXPIRE || 30) *
                24 * 60 * 60 * 1000
        });


        return res.status(200).json({
            message: `${user.name} Welcome back`
        });

    } catch (err) {
        next(err);
    }
};

exports.refreshToken = async (req, res, next) => {
    try {
        const token = req.cookies["Refresh-Token"]
        if (!token) {
            return res.status(401).json({ message: "Refresh token not found..." })
        }

        const userID = await refreshTokenModel.verifyToken(token)
        if (!userID) {
            return res.status(401).json({ message: "Invalid refresh token" })
        }

        const accessToken = jwt.sign(
            { userID },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" }
        )

        res.cookie("Access-Token", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Access token refreshed"
        })
    } catch (err) {
        next(err)
    }
}

