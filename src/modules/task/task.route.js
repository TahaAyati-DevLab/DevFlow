const express = require('express');
const router = express.Router();
const controller = require('./task.controller.js');

router.route("/").post(controller.create).get(controller.getAll)

module.exports = router;