require("dotenv").config();
const express = require("express");
const cors = require("cors");
const passport = require("./config/passport");

const connectDB = require("./config/db");
require("./config/redis");      
require("./config/pubsub");     

const messageRoutes = require("./routes/messageRoutes");
const authRoutes = require("./routes/authRoutes");
const queueRoutes = require("./routes/queueRoutes");


require("./workers/messageWorker");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(passport.initialize());

connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", messageRoutes);
app.use("/api/queue", queueRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\nServer running on port ${PORT}`);
  console.log(`Queue Monitor: http://localhost:5173/queue-monitor\n`);
});
