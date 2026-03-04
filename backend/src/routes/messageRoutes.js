const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/auth");

const {
  createMessage,
  getMessages,
  pushMessagesToRedis,
  getMessagesFromRedis,
  clearRedisData,
} = require("../controllers/messageController");

// All message routes are protected 
router.post("/messages", requireAuth, createMessage);
router.get("/messages", requireAuth, getMessages);

router.post("/push-to-redis", requireAuth, pushMessagesToRedis);
router.get("/redis/messages", requireAuth, getMessagesFromRedis);
router.delete("/redis/clear", requireAuth, clearRedisData);

module.exports = router;
