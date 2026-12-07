const categoryModel = require("./../../models/Category.js")

exports.create = async (req, res, next) => {
    try {
        const { title } = req.body
        const categoryTitle = title.trim()

        const isCategoryExist = await categoryModel.findOne({
            title: categoryTitle,
            creator: req.user._id
        })

        if (isCategoryExist) {
            return res.status(409).json({
                success: false,
                message: "A category with this title already exists."
            })
        }

        const category = await categoryModel.create({
            title: categoryTitle,
            creator: req.user._id
        })

        return res.status(201).json({
            success: true,
            message: "Category created successfully.",
            data: category
        })

    } catch (err) {
        next(err)
    }
}

exports.allCategory = async (req, res, next) => {
    try {
        const categories = await categoryModel.find({
            creator: req.user._id
        })

        return res.status(200).json({
            success: true,
            data: categories
        })
    } catch (err) {
        next(err)
    }
}

exports.removeCategory = async (req, res, next) => {
    //*code
}