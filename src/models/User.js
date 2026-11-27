const mongoose = require("mongoose");
const { Schema } = require("zod/v3");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["LEAD", "CONTRIBUTOR", "ADMIN"],
        default: "CONTRIBUTOR"
    },
    isVerified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

const model = mongoose.model("User",userSchema)
module.exports = model