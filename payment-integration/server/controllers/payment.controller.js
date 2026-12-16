import { configDotenv } from "dotenv";
import razorpayinstance from "../config/razorpay.config";
import crypto from 'crypto'
configDotenv()
const createorder = async (req,res)=>{
    const {courseid,amount} = req.body;
    const options = {
        amount:amount*100,
        currency:"INR",
        receipt:"receipt_order_1"
    };
    try {
        razorpayinstance.orders.create(options,(err,order)=>{
            if(err){
                return res.status(500).json({success:false,message:"something went wrong"
                })
            }
            return res.status(200).json({success:true,message:"Order created successfully"})
        })
    } catch (error) {
        return res.status(500).json({
            message:"something went wrong"
        })
    }
}
const verifypayment = async(req,res)=>{
    const {order_id,payment_id,signature} = req.body;
    const secretkey = process.env.RAZORPAY_KEY_SECRET;
    const hmac = crypto.createHmac("sha256",secretkey)
    hmac.update(order_id + "|" + payment_id);
    const generatedsignature = hmac.digest("hex")
    if(generatedsignature===signature){
        return res.status(200).json({success:true,message:"Payment verification successfull"})
    }
    else{
        return res.status(400).json({success:false,message:"Payment verification failed"})
    }

}
export default {createorder,verifypayment}
