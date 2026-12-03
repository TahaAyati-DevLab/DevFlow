const express = require('express');
const router = express.Router();
const controller = require('./dashboard.controller');
const auth = require("./../../middlewares/auth.js")

router.route('/').get(auth, controller.getDashboard)

module.exports = router;