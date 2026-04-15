import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContent.jsx";
import React, { useState, useContext, useEffect } from "react";
import { ScaleLoader } from "react-spinners";

function ChatWindow() {
    const { prompt, setPrompt, reply, setReply, currId, prevChats, setPrevChats,newChat,setNewChat } = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const getReply = async () => {
        setLoading(true);
        setNewChat(false);
        const options = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ threadId: currId, message: prompt })
        };
        try {
            const response = await fetch("http://localhost:8080/api/chat", options);
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const data = await response.json();
            setReply(data.message);
            //setPrompt("");
        } catch (err) {
            console.error("Error fetching reply:", err);
        }
        setLoading(false);
    }

    useEffect(() => {
        if (prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, 
                    { role: "user", content: prompt },
                    { role: "assistant", content: reply}
                ]
            ));
        }
        setPrompt("");
    }, [reply]);

    const profileDrop=()=>{
        setIsOpen(!isOpen);
    }

    return (
        <>
            <div className="chatWindow">
                <div className="navbar">
                    <span>Gemini <i className="fa-solid fa-caret-down"></i></span>
                    <span onClick={()=>(profileDrop())}><i className="fa-solid fa-user"></i></span>
                </div>
                {
                    isOpen &&
                    <div className="dropDown">
                        <div>Settings</div>
                        <div>Updates & FAQ</div>
                        <div>Log out</div>
                    </div>
                }
                <Chat />
                <ScaleLoader color="#fff" loading={loading}>
                </ScaleLoader>
                <div className="chatInput">
                    <div className="inputBox">
                        <input type="text" placeholder="Ask anything" value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => e.key === 'Enter' ? getReply() : ""} />
                        <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                    </div>
                    <p style={{ fontSize: "14px" }}>Gemini can make mistakes. Check important info. See Cookie Preferences.</p>
                </div>
            </div>
        </>
    );
}

export default ChatWindow;