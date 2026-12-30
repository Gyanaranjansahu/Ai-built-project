import mongoose  from "mongoose";
import { string } from "zod";

const otpSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    otp:{
        type:string,
        required:true
    },
    expireAt:{
        type:Date,
        required:true
    }
},
{
    timestamps:true
}
)

let otpCreate=mongoose.model("forgetPassword",otpSchema)
export default otpCreate