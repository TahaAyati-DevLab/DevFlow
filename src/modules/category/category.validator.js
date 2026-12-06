const zod = require("zod")

const categoryValidationSchema = zod.object({
    title: zod
        .string()
        .trim()
        .min(3, "Category title must be at least 3 characters.")
        .max(50, "Category title cannot exceed 50 characters.")
})

module.exports = { categoryValidationSchema }