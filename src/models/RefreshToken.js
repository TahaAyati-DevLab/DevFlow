const mongoose = require("mongoose")
const { v4: uuidv4 } = require("uuid")

const refreshTokenSchema = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    expireDays: {
        type: String,
        required: true
    },
    token: {
        type: String,
        required: true
    }
}, { timestamps: true })

refreshTokenSchema.statics.createToekn = async function (user) {
    const expireDays = process.env.REFRESH_TOKEN_EXPIRE_DAYS
    const refreshToken = uuidv4();
    const refreshTokenDoc = await this.create({
        user: user._id,
        expireDays: expireDays,
        token: refreshToken
    })
    return refreshTokenDoc
}

refreshTokenSchema.statics.verifyToken = async function (token) {
    const refreshTokenDoc = await this.finOne({ token });
    if (refreshTokenDoc && refreshTokenDoc.expire.getTime() >= Date.now()) {
        return refreshTokenDoc.user
    }
    return null;
}

const model = mongoose.model("RefreshToken", refreshTokenSchema)
module.exports = model