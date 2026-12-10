const { Redis } = require("ioredis");
require("dotenv").config();

const redis = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379"
);

redis.on("error", (err) => {
  console.error("Redis connection error:", err.message);
});

module.exports = redis;
