import React, { useEffect, useRef, useState } from "react";
import { FcComments } from "react-icons/fc";
import ChatLists from "./ChatLists";
import InputText from "./InputText";
import socketIOClient from "socket.io-client";
import '../style.css';

const ChatContainer = ({ user, setUser }) => {
  const [chats, setChats] = useState([]);
  const socketRef = useRef();

  useEffect(() => {
    socketRef.current = socketIOClient("http://localhost:3002");

    socketRef.current.on("chat", (chats) => {
      setChats(chats);
    });

    socketRef.current.on("message", (msg) => {
      setChats((prev) => [...prev, msg]);
    });

    return () => socketRef.current.disconnect();
  }, []);

  const addMessage = (chatText) => {
    const newChat = {
      username: user,
      message: chatText,
      avatar: localStorage.getItem("avatar"),
    };
    socketRef.current.emit("newMessage", newChat);
  };

  const Logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <div className="home">
      <div className="chats_header">
        <h4>{user}</h4>
        <p>
          <FcComments className="chats_icon" /> Chat Room
        </p>
        <p className="chats_logout" onClick={Logout}><strong>Logout</strong></p>
      </div>
      <ChatLists chats={chats} />
      <InputText addMessage={addMessage} />
    </div>
  );
};

export default ChatContainer;
