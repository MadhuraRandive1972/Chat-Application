import React, { useEffect, useRef } from 'react';
import '../style.css';

const ChatLists = ({ chats }) => {
  const endOfMessages = useRef();
  const user = localStorage.getItem('user');

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats]);

  return (
    <div className="chats_list">
      {chats.map((chat, index) => (
        <div
          key={index}
          className={chat.username === user ? 'chat_sender' : 'chat_receiver'}
        >
          <img src={chat.avatar} alt="avatar" />
          <p>
            <strong>{chat.username}</strong> <br />
            {chat.message}
          </p>
        </div>
      ))}
      <div ref={endOfMessages}></div>
    </div>
  );
};

export default ChatLists;
