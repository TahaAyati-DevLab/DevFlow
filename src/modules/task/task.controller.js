const { boolean } = require("zod")
const taskModel = require("./../../models/Task.js")

exports.create = async (req, res, next) => {
    try {
        const { title, description, checklist } = req.body

        const isExistTask = await taskModel.findOne({ title, user: req.user._id })
        if (isExistTask) {
            return res.status(409).json({ success: false, message: "A task with this title already exists." })
        }

        const task = await taskModel.create({
            title,
            description,
            checklist,
            user: req.user._id
        })

        return res.status(201).json({ success: true, message: "Task created successfully" })

    } catch (err) {
        next(err)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const tasks = await taskModel.find({ user: req.user._id }).populate("user", "-password -__v")
        return res.status(200).json({ success: true, data: tasks })
    } catch (err) {
        next(err)
    }
}

exports.updateTaskStatus = async (req, res, next) => {
    try {
        const taskID = req.params.id
        const { isCompleted } = req.body

        if (typeof isCompleted !== "boolean") {
            return res.status(400).json({ message: "isCompleted must be a boolean" })
        }

        const task = await taskModel.findOneAndUpdate({
            _id: taskID,
            user: req.user._id
        },
            {
                $set: {
                    isCompleted,
                    completedAt: isCompleted ? new Date() : null
                }
            })

        if (!task) {
            return res.status(404).json({ success: false, message: "Task not found." })
        }

        return res.status(200).json({ success: true, message: "The task has been completed successfully." })

    } catch (err) {
        next(err)
    }
}

exports.remove = async (req, res, next) => {
    try {
        const taskID = req.params.id
        const task = await taskModel.findByIdAndDelete({ _id: taskID, user: req.user._id })
        if (!task) {
            return res.status(404).json({ message: "Task not found!!" })
        }

        return res.status(200).json({ message: "Task remove Successfully..." })
    } catch (err) {
        next(err)
    }
}

exports.updateTask = async (req, res, next) => {
    try {
        const taskID = req.params.id
        const { title, description, checklist } = req.body

        const task = await taskModel.findOneAndUpdate({ _id: taskID },
            {
                $set: {
                    title,
                    description,
                    checklist
                }
            }
        )

        if (!task) {
            return res.status(404).json({ message: "Task not found!!" })
        }

        return res.status(200).json({ message: "Task updated successfully..." })
    } catch (err) {
        next(err)
    }
}

exports.updateChecklistStatus = async (req, res, next) => {
    try {
        const { id: taskID, checklistID } = req.params
        const { isCompleted } = req.body

        const task = await taskModel.findOneAndUpdate(
            {
                _id: taskID,
                "checklist._id": checklistID
            },
            {
                $set: {
                    "checklist.$.isCompleted": isCompleted
                }
            },
            { returnDocument: 'after' }
        )

        if (!task) {
            return res.status(404).json({
                message: "Task or checklist not found!"
            })
        }

        return res.status(200).json({
            message: "Checklist status updated successfully",
            task
        })

    } catch (err) {
        next(err)
    }
}