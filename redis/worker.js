import { Worker } from "bullmq";
import sendemail from "./config/sendemail.config.js";
import redis from "./config/redis.config.js";

const worker = new Worker(
    "emailqueue",

    async (job) => {
        console.log("Job started");

        const email = job.data.email;

        await sendemail(email);

        console.log("Job completed");
    },

    {
        connection: redis
    }
);

worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed successfully`);
});

worker.on("failed", (job, err) => {
    console.log(`Job ${job?.id} failed: ${err.message}`);
});

console.log("Worker is running...");