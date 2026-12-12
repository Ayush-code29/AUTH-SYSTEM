import { Queue } from "bullmq";
import redis from "./server.js";
const emailqueue = new Queue("emailqueue",{connection:redis})
export default emailqueue