import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    role:{
        type:String,
        enum:["admin","operator","user"],
        default: "user",
    },
    vehicleNumber: {
    type: String,
}
});
export default mongoose.model("User",userSchema);