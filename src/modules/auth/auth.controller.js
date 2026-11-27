const userModel = require("./../../models/User.js")

exports.register = async (req, res, next) => {
    try {
        const { name, username, email, password } = req.body

        const isUserExist = await userModel.findOne({ $or: [{ username, email }] })
        if (isUserExist) {
            return res.status(409).json({ message: "This username or email is already taken." })
        }

        const role = (await userModel.countDocuments()) === 0 ? "ADMIN":"CONTRIBUTOR"

        const user = new userModel({
            name,
            username,
            email,
            password,
            role
        })

        await user.save()

        return res.status(201).json({ message: "You have successfully registered." })
    } catch (err) {
        next(err)
    }
}