const mongoose = require("mongoose")
const categorySchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    creator:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    }
},{timestamps:true})

const model = mongoose.model("Category",categorySchema)
module.exports = model