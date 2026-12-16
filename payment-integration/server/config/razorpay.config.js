import razorpay from 'razorpay'
import dotenv, { configDotenv } from 'dotenv'
configDotenv()
const razorpayinstance = ()=>{
    return new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
    });
}
export default razorpayinstance