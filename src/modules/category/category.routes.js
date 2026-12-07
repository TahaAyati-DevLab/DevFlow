const express = require("express")
const router = express.Router()
const controller = require("./category.controller.js")
const auth = require("./../../middlewares/auth.js")
const validate = require("./../../middlewares/validation.middleware.js");
const {categoryValidationSchema} = require("./category.validator.js")

router.route("/").post(auth,validate(categoryValidationSchema),controller.create).get(auth,controller.allCategory)
router.route("/remove/:id").delete(auth,controller.removeCategory)

module.exports = router