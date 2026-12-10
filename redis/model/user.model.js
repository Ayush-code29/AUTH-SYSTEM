import mongoose from "mongoose";
const userschema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
},{timestamps:true})
const User = mongoose.model("user",userschema)
export default User