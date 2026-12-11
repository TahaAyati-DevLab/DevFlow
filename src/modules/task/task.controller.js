const taskModel = require("./../../models/Task.js")

exports.create = async(req,res,next)=>{
    try{
        const {title,description,checklist} = req.body
        
        const isExistTask = await taskModel.findOne({title,user:req.user._id})
        if(isExistTask){
            return res.status(409).json({success:false,message:"A task with this title already exists."})
        }

        const task = await taskModel.create({
            title,
            description,
            checklist,
            user:req.user._id
        })

        return res.status(201).json({success:true,message:"Task created successfully"})
        
    }catch(err){
        next(err)
    }
}

exports.getAll = async(req,res,next)=>{
    try{
        const tasks = await taskModel.find({user:req.user._id}).populate("user","-password -__v")
        return res.status(200).json({success:true,data:tasks})
    }catch(err){
        next(err)
    }
}