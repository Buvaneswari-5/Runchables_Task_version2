const messageQueue = require("../config/queue");
const Message = require("../models/Message");
const { publisher, MESSAGE_CHANNEL } = require("../config/pubsub");

//QUEUE WORKER
messageQueue.process(async (job) => {
  const { subject, message } = job.data;

  console.log(`\n[Worker] Processing job #${job.id} — "${subject}"`);

  // Simulate processing time
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Update job progress 
  await job.progress(50);

  // Save message to MongoDB
  const saved = new Message({ subject, message });
  await saved.save();

  await job.progress(80);

 
  const event = {
    event: "message.processed",
    jobId: String(job.id),
    data: {
      id: saved._id,
      subject: saved.subject,
      message: saved.message,
      createdAt: saved.createdAt,
    },
    timestamp: new Date().toISOString(),
  };

  await publisher.publish(MESSAGE_CHANNEL, JSON.stringify(event));
  console.log(`[Worker] Job #${job.id} done — published to Redis channel`);

  await job.progress(100);
  return { messageId: saved._id };
});

// Event hooks for logging 

messageQueue.on("completed", (job, result) => {
  console.log(`[Queue] ✅ Job #${job.id} completed. MongoDB ID: ${result.messageId}`);
});

messageQueue.on("failed", (job, err) => {
  console.error(`[Queue] ❌ Job #${job.id} failed (attempt ${job.attemptsMade}): ${err.message}`);
});

messageQueue.on("stalled", (job) => {
  console.warn(`[Queue] ⚠️  Job #${job.id} stalled — will retry`);
});

messageQueue.on("active", (job) => {
  console.log(`[Queue] 🔄 Job #${job.id} is now active`);
});

messageQueue.on("waiting", (jobId) => {
  console.log(`[Queue] ⏳ Job #${jobId} is waiting in queue`);
});

console.log("[Worker] Message worker started and listening for jobs...");
