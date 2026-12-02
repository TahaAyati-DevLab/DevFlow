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

// Catch-all 404 handler for undefined routes or unsupported HTTP methods
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Page not found. Please check the path or method.",
    })
})

module.exports = app