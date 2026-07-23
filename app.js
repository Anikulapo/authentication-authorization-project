const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/auth.routes")
const app = express();
const errorHandler = require("./middleware/error.middleware")



const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"], 
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true 
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/auth",authRouter)


app.use(errorHandler)
module.exports = app;