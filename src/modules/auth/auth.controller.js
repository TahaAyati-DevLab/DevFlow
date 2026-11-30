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

        const hashedPassword = await bcrypt.hash(password, 10)

        await sendOTP({
            name,
            username,
            email,
            password: hashedPassword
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

        const user = await userModel.create({
            name: verification.name,
            username: verification.username,
            email: verification.email,
            password: verification.password,
            role: (await userModel.countDocuments()) === 0
                ? "ADMIN"
                : "CONTRIBUTOR"
        })

        await verification.deleteOne()

        return res.status(201).json({
            message: "Email verified and account created successfully."
        })

    } catch (err) {
        next(err)
    }
}