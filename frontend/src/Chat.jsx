import "./Chat.css"; 
import { useContext, useEffect ,useState} from "react";
import { MyContext } from "./MyContent.jsx";
import ReactMarkDown from "react-markdown";
import Rehype from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
function Chat(){
    const { newChat ,prevChats,reply } = useContext(MyContext);
    const [latestReply, setLatestReply] =useState(null);

    useEffect(() => {
        if(reply === null){
            setLatestReply(null);
            return; 
        }
        if (prevChats.length === 0 || !reply) {
            setLatestReply(null);
            return;
        }
        const content = reply.split(" ");
        let idx = 1;
        setLatestReply(""); // Start with empty

        const interval = setInterval(() => {
            setLatestReply(content.slice(0, idx).join(" "));
            idx++;
            if (idx > content.length) {
                clearInterval(interval);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [prevChats, reply]);

    return (
        <>
            {newChat && <h1>What can I help with?</h1>}
            <div className="chats">
                {
                    prevChats.slice(0,-1).map((chat, index) => (
                        <div className={chat.role === "user" ? "userDiv" : "gptDiv"} key={index}>
                            {
                                chat.role ==="user"?
                                <p className="userMessage">{chat.content}</p>:
                                <ReactMarkDown rehypePlugins={Rehype}>{chat.content}</ReactMarkDown>
                            }
                        </div>
                    ))
                }

                {
                    prevChats.length>0 && latestReply!==null && 
                    <div className="gptDiv" key={"typing"}>
                        <ReactMarkDown rehypePlugins={Rehype}>{latestReply}</ReactMarkDown>
                    </div>
                }

                {
                    prevChats.length>0 && latestReply===null && 
                    <div className="gptDiv" key={"non-typing"}>
                        <ReactMarkDown rehypePlugins={Rehype}>{prevChats[prevChats.length-1].content}</ReactMarkDown>
                    </div>
                }
            </div>                    
        </>
    ) 
}

export default Chat;