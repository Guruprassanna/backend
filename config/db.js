import mongoose from "mongoose";
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo connct");
        console.log("Mongo URI:", process.env.MONGO_URI);

    }catch(err){
        console.log(err)
        process.exit(1)
    }

};
export default connectDB