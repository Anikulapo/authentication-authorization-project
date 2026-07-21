const express = require("express");
const authRouter = require("./routes/auth.routes")
const app = express();
const errorHandler = require("./middleware/error.middleware")

app.use(express.json());

app.use("/auth",authRouter)


app.use(errorHandler)
module.exports = app;