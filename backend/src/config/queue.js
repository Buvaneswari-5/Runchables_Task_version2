const Bull = require("bull");

const messageQueue = new Bull("message-processing", {
  redis: {
    host: "127.0.0.1",
    port: 6379,
  },
  defaultJobOptions: {
    attempts: 3,          
    backoff: {
      type: "exponential",
      delay: 2000,        
    },
    removeOnComplete: 50, 
    removeOnFail: 20,     
  },
});

messageQueue.on("error", (err) => {
  console.error("Queue error:", err.message);
});

console.log("Bull Queue initialized");

module.exports = messageQueue;
