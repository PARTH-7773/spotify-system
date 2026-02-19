const express = require("express");
const cookieParser = require("cookie-parser")
const authrouter = require("../src/routes/auth.route")
const musicrouter = require("../src/routes/music.route")

const app = express()
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth",authrouter)
app.use("/api/music",musicrouter)


module.exports = app;