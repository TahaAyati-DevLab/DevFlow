const zod = require("zod");

const registerValidationSchema = zod.object({
    name: zod.string()
        .min(3, "Name must be at least 3 characters long.")
        .max(25, "Name must not exceed 25 characters."),

    username: zod.string()
        .min(3, "Username must be at least 3 characters long.")
        .max(25, "Username must not exceed 25 characters."),

    email: zod.string()
        .email("Please enter a valid email address.")
        .max(120, "Email must not exceed 120 characters."),

    password: zod.string()
        .min(8, "Password must be at least 8 characters long.")
});

const loginValidationSchema = zod.object({
    email: zod.string()
        .email("Please enter a valid email address.")
        .max(120, "Email must not exceed 120 characters."),
    password: zod.string()
});

module.exports = { registerValidationSchema, loginValidationSchema };