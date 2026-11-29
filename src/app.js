const express = require("express")
const app = express()
const cors = require("cors")
const cookieParser = require("cookie-parser")
const { setHeaders } = require("./middlewares/setHeaders.js")

const authRouter = require("./modules/auth/auth.route.js")

// Body Parsers
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}

))
app.use(setHeaders)

// resHeader

// Routers
app.use("/api/auth", authRouter)


module.exports = app