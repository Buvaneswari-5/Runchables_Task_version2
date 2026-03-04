const redis = require("redis");



const publisher = redis.createClient({ url: process.env.REDIS_URL });
const subscriber = redis.createClient({ url: process.env.REDIS_URL });

publisher.on("error", (err) => console.error("Publisher Redis error:", err));
subscriber.on("error", (err) => console.error("Subscriber Redis error:", err));

const connectPubSub = async () => {
  await publisher.connect();
  await subscriber.connect();
  console.log("Redis Pub/Sub Connected (publisher + subscriber)");
};

connectPubSub();


const MESSAGE_CHANNEL = "message.events";

module.exports = { publisher, subscriber, MESSAGE_CHANNEL };
