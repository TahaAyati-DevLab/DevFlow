const express = require("express")
const router = express.Router()
const controller = require("./auth.controller.js")
const validate = require("./../../middlewares/validation.middleware.js");
const { registerValidationSchema } = require("./auth.validator.js");

router.route("/register").post(validate(registerValidationSchema),controller.register)

module.exports = router