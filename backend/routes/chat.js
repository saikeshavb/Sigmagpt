import express from "express";
  
import Thread from "../models/Thread.js";
import getGeminiAPIResponse from "../utils/geminiai.js"; 

const router = express.Router();

router.post("/test",async(req,res)=>{
    const thread=new Thread({
        threadId: "test-thread-2",
        title: "Test Thread 2",
        messages: [
            {
                role: "user",
                content: "What can you do?",
            }
        ]
    });
    const resp=await thread.save();
    res.send(resp);
});

router.get("/threads",async(req,res)=>{
    try {
        const threads = await Thread.find().sort({ updatedAt: -1 });// Sort by updatedAt in descending order 
        res.json(threads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

})

router.get("/threads/:threadId", async (req, res) => {
    try {
        const thread = await Thread.findOne({ threadId: req.params.threadId });
        if (!thread) {
            return res.status(404).json({ message: "Thread not found" });
        }
        res.json(thread.messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete("/threads/:threadId", async (req, res) => {
    try{
        const {threadId}=req.params;
        const thread=await Thread.findOne({threadId});
        if(!thread){
            return res.status(404).json({message:"Thread not found"});
        }
        await Thread.deleteOne({threadId});
        res.json({message:"Thread deleted successfully"});
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"Error Deleting Chat"});
    }
});

router.post("/chat",async(req,res)=>{
    //console.log("Incoming body:", req.body);
    const {threadId,message}=req.body;
    try {
        let thread=await Thread.findOne({threadId});
        if(!thread){
            thread=new Thread({
                threadId,
                title:message,
                messages:[{role:"user",content:message}]
            });
        }
        else{
            thread.messages.push({role:"user",content:message});
        }
        const geminiResponse=await getGeminiAPIResponse(message);
        thread.messages.push({role:"assistant",content:geminiResponse});    
        thread.updatedAt=Date.now();
        await thread.save();
        res.json({message:geminiResponse});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Error fetching thread"});
    }
});
export default router;