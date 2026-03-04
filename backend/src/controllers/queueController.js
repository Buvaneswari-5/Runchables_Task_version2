const messageQueue = require("../config/queue");
const { subscriber, MESSAGE_CHANNEL } = require("../config/pubsub");

const sseClients = new Set();


let subscriptionReady = false;

const initSubscription = async () => {
  if (subscriptionReady) return;
  subscriptionReady = true;

  await subscriber.subscribe(MESSAGE_CHANNEL, (rawMessage) => {
    const data = JSON.parse(rawMessage);
    console.log(`[PubSub] Received event: ${data.event} for job #${data.jobId}`);

    // Broadcast to all connected SSE clients
    const payload = `data: ${JSON.stringify(data)}\n\n`;
    sseClients.forEach((client) => {
      try {
        client.write(payload);
      } catch {
        sseClients.delete(client);
      }
    });

    console.log(`[SSE] Broadcast to ${sseClients.size} connected client(s)`);
  });

  console.log(`[PubSub] Subscribed to channel: "${MESSAGE_CHANNEL}"`);
};

initSubscription();


const sseHandler = (req, res) => {
  // SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no"); 
  res.flushHeaders();

  // Send a heartbeat
  const heartbeat = setInterval(() => {
    res.write(`: heartbeat\n\n`);
  }, 25000);

  // Send confirmation that connection is open
  res.write(
    `data: ${JSON.stringify({
      event: "connected",
      message: "SSE connection established. Listening for queue events...",
      timestamp: new Date().toISOString(),
    })}\n\n`
  );

  sseClients.add(res);
  console.log(`[SSE] Client connected. Total: ${sseClients.size}`);

  // Clean up when client disconnects
  req.on("close", () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
    console.log(`[SSE] Client disconnected. Total: ${sseClients.size}`);
  });
};

// Queue Stats 
const getQueueStats = async (req, res) => {
  try {
    const [waiting, active, completed, failed, delayed] = await Promise.all([
      messageQueue.getWaitingCount(),
      messageQueue.getActiveCount(),
      messageQueue.getCompletedCount(),
      messageQueue.getFailedCount(),
      messageQueue.getDelayedCount(),
    ]);

    // Fetch recent jobs from each state
    const [completedJobs, failedJobs, waitingJobs] = await Promise.all([
      messageQueue.getCompleted(0, 9),
      messageQueue.getFailed(0, 4),
      messageQueue.getWaiting(0, 4),
    ]);

    res.json({
      success: true,
      stats: { waiting, active, completed, failed, delayed },
      recentCompleted: completedJobs.map((j) => ({
        id: String(j.id),
        subject: j.data.subject,
        finishedOn: j.finishedOn,
        processedOn: j.processedOn,
        duration: j.finishedOn && j.processedOn ? j.finishedOn - j.processedOn : null,
      })),
      recentFailed: failedJobs.map((j) => ({
        id: String(j.id),
        subject: j.data.subject,
        failedReason: j.failedReason,
        attemptsMade: j.attemptsMade,
        timestamp: j.timestamp,
      })),
      waitingJobs: waitingJobs.map((j) => ({
        id: String(j.id),
        subject: j.data.subject,
        timestamp: j.timestamp,
      })),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


const clearQueue = async (req, res) => {
  try {
    await messageQueue.clean(0, "completed");
    await messageQueue.clean(0, "failed");
    res.json({ success: true, message: "Queue history cleared" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { sseHandler, getQueueStats, clearQueue };
