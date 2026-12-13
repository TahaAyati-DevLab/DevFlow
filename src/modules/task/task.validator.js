const zod = require("zod")

const taskValidationSchema = zod.object({
    title: zod
        .string()
        .trim()
        .min(3, "Category title must be at least 3 characters.")
        .max(50, "Category title cannot exceed 50 characters."),

    description: zod
        .string()
        .trim()
        .min(3, "Category title must be at least 3 characters.")
        .max(100, "Category title cannot exceed 100 characters."),

    checklist: zod
        .array(
            zod.object({
                title: zod
                    .string()
                    .min(3, "Category title must be at least 3 characters.")
                    .max(50, "Category title cannot exceed 50 characters."),
                isCompleted: zod
                    .boolean()
                    .default(false)
            })
        )
})

module.exports = { taskValidationSchema }