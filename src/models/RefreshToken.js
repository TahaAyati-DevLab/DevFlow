const mongoose = require("mongoose")

const refreshTokenSchema = new mongoose.Schema({
    user:{
        type: mongoose.Types.ObjectId,
        ref:"User",
        required:true
    },
    expireDays:{
        type:String,
        required:true
    },
    token:{
        type:String,
        required:true
    }
},{timestamps:true})



const model = mongoose.model("RefreshToken",refreshTokenSchema)
module.exports = model