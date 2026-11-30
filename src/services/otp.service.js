const { generateOTP } = require("./../utils/otp.js")
const { sendEmail } = require("./email.service.js")

const EmailVerification = require("./../models/EmailVerification.js")

const createOTP = async (userData) => {
    const code = generateOTP()

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    await EmailVerification.deleteMany({
        email: userData.email
    })

    await EmailVerification.create({
        ...userData,
        code,
        expiresAt
    })

    return code
}

const sendOTP = async (userData) => {
    const code = await createOTP(userData)

    await sendEmail(
        userData.email,
        "Email Verification",
        `<h2>Your verification code is: ${code}</h2>`
    )

    return true
}
module.exports = { createOTP,sendOTP }