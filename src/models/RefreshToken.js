
const mongoose = require("mongoose")
const { v4: uuidv4 } = require("uuid")

const refreshTokenSchema = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    expire: {
        type: Date,
        required: true
    },
    token: {
        type: String,
        required: true,
        unique: true
    }
}, { timestamps: true })

refreshTokenSchema.statics.createToken = async function (user) {
    const expireDays = Number(process.env.REFRESH_TOKEN_EXPIRE || 30)

    const token = uuidv4()

    const refreshTokenDoc = await this.create({
        user: user._id,
        expire: new Date(Date.now() + expireDays * 24 * 60 * 60 * 1000),
        token
    })

    return refreshTokenDoc
}

refreshTokenSchema.statics.verifyToken = async function (token) {
    const refreshTokenDoc = await this.findOne({ token })

    if (!refreshTokenDoc || refreshTokenDoc.expire.getTime() <= Date.now()) {
        return null
    }

    return refreshTokenDoc.user
}

const model = mongoose.model("RefreshToken", refreshTokenSchema)

module.exports = model
