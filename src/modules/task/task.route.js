const express = require('express');
const router = express.Router();
const controller = require('./task.controller.js');
const auth = require("./../../middlewares/auth.js")
const validate = require("./../../middlewares/validation.middleware.js")
const {taskValidationSchema} = require("./task.validator.js")

router.route("/").post(validate(taskValidationSchema),auth,controller.create).get(auth,controller.getAll)
router.route("/:id").put(auth,controller.updateTaskStatus).delete(auth,controller.remove)
router.route("/updateTask/:id").put(auth,controller.updateTask)
router.route("/:id/checklist-status/:checklistID").put(auth,controller.updateChecklistStatus)

module.exports = router;