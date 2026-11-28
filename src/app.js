const express = require("express")
const app = express()
const cors = require("cors")
const cookieParser = require("cookie-parser")

const authRouter = require("./modules/auth/auth.route.js")

// Body Parsers
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({limit:"50mb",extended:true}))
app.use(cors())

// resHeader
app.use(cookieParser())

// Routers
app.use("/api/auth",authRouter)


module.exports = app