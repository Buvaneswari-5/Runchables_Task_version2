const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const requireAuth = require("../middleware/auth");
const { sseHandler, getQueueStats, clearQueue } = require("../controllers/queueController");


const requireAuthSSE = async (req, res, next) => {
  const token = req.query.token;

  if (!token) {
    return res.status(401).end();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).end();
    req.user = user;
    next();
  } catch {
    return res.status(401).end();
  }
};


router.get("/events", requireAuthSSE, sseHandler);


router.get("/stats", requireAuth, getQueueStats);


router.delete("/clear", requireAuth, clearQueue);

module.exports = router;
