const express = require('express');
const router = express.Router();
const controller = require('./task.controller.js');
const auth = require("./../../middlewares/auth.js")

router.route("/").post(auth,controller.create).get(auth,controller.getAll)

module.exports = router;