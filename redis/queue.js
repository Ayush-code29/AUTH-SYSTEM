import { Queue } from "bullmq";
import redis from "./config/redis.config.js";

const emailqueue = new Queue("emailqueue", {
    connection: redis
});

export default emailqueue;