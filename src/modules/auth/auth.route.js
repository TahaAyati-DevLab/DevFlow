const express = require("express")
const router = express.Router()
const controller = require("./auth.controller.js")
const validate = require("./../../middlewares/validation.middleware.js");
const { registerValidationSchema,loginValidationSchema } = require("./auth.validator.js");

router.route("/register").post(validate(registerValidationSchema),controller.register)
router.post("/verify-email", controller.verifyEmail)

router.route("/login").post(validate(loginValidationSchema), controller.login)
router.route("/refresh-token").post(controller.refreshToken)

module.exports = router