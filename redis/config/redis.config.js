import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const redis = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null
});

redis.on("connect", () => {
    console.log("Redis connected successfully!");
});

redis.on("error", (err) => {
    console.log("Redis error:", err.message);
});

export default redis;