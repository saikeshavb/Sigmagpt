import mongoose from "mongoose";
const { Schema } = mongoose;
const messageSchema=new Schema({
    role:{
        type:String,
        enum:["user", "assistant"],
        required:true,
    },
    content:{
        type:String,
        required:true,
    },
    timestamp:{
        type:Date,
        default:Date.now,
    }
})
const ThreadSchema=new Schema({
    threadId:{
        type:String,
        required:true,
        unique:true,
    },
    title:{
        type:String,
        default:"New chat",
    },
    messages:[messageSchema],
    createdAt:{
        type:Date,
        default:Date.now,
    },
    updatedAt:{
        type:Date,
        default:Date.now,
    },
})
export default mongoose.model("Thread", ThreadSchema);