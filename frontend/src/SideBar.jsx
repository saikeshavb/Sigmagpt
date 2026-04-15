import "./SideBar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContent.jsx";
import { v1 as uuidv1 } from "uuid";
export default function SideBar() {
  const { allThreads, setAllThreads, currId, newChat, setNewChat, setPrompt, setReply, setCurrId, setPrevChats } = useContext(MyContext);

  const getAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/threads");
      const data = await response.json();
      const filteredData = data.map(thread => ({ threadId: thread.threadId, title: thread.title }));
      setAllThreads(filteredData);
      //console.log(filteredData );
    } catch (err) {
      console.error("Error fetching threads:", err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currId]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrId(uuidv1());
    setPrevChats([]);
  };


const changeThread = async (threadId) => {
    setCurrId(threadId);
    try {
      const response = fetch(`http://localhost:8080/api/threads/${threadId}`);
      const data = await (await response).json();
      setPrevChats(data);
      setNewChat(false);
      setReply(null);
    } catch (err) {
      console.error("Error fetching the thread:", err);
    }
}

const deleteThread = async (threadId) => {
    try{
      const response=await fetch(`http://localhost:8080/api/threads/${threadId}`,{method:"DELETE"});
      const data= await response.json();
      if(threadId===currId){
        createNewChat();
      }
      setAllThreads(allThreads.filter(thread=>threadId!==thread.threadId));
    }catch(err){
        console.error("Error deleting the thread:", err);
    }
}

  return (
    <section className="sidebar">
      <button onClick={createNewChat}>
        <img src="src/assets/blacklogo.png" alt='logo' className="logo"></img>
        <span><i className="fa-solid fa-pen-to-square"></i></span>
      </button>

      <ul className="history">
        {
          setAllThreads && allThreads.map((thread) => (
            <li key={thread.threadId} onClick={(e) => changeThread(thread.threadId)}>{thread.title}<i className="fa-solid fa-trash" onClick={(e) => { e.stopPropagation(); deleteThread(thread.threadId) }}></i></li>
          ))
        }

      </ul>

      <div className="sign" style={{display:"flex",alignItems:"center",gap:"10px",justifyContent:"center",marginTop:"auto",paddingBottom:"10px"}}>
        <p> By keshav</p>
      </div>
    </section>
  );
}