const Message = require("../models/Message");
const redisClient = require("../config/redis");
const messageQueue = require("../config/queue");


const createMessage = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Add job to Bull queue
    const job = await messageQueue.add(
      { subject, message },
      {
        attempts: 3,
        backoff: { type: "exponential", delay: 2000 },
        removeOnComplete: 50,
        removeOnFail: 20,
      }
    );

// Respond immediately with job details
    res.status(202).json({
      success: true,
      message: "Message queued for processing",
      jobId: String(job.id),
      status: "queued",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET: Fetch messages from MongoDB (unchanged)
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// POST: Push MongoDB data to Redis (unchanged)
const pushMessagesToRedis = async (req, res) => {
  try {
    const messages = await Message.find();
    await redisClient.set("messages", JSON.stringify(messages));
    res.status(200).json({
      success: true,
      message: "Messages pushed to Redis successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET: Fetch messages from Redis (unchanged)
const getMessagesFromRedis = async (req, res) => {
  try {
    const data = await redisClient.get("messages");
    if (!data) {
      return res.status(404).json({ message: "No data in Redis" });
    }
    res.status(200).json({ success: true, data: JSON.parse(data) });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// DELETE: Clear Redis data (unchanged)
const clearRedisData = async (req, res) => {
  try {
    await redisClient.del("messages");
    res.status(200).json({ success: true, message: "Redis data cleared successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  createMessage,
  getMessages,
  pushMessagesToRedis,
  getMessagesFromRedis,
  clearRedisData,
};
