import React from 'react';
import { useChat } from '../hooks/useChat';
import MessageList from './MessageList';
import InputArea from './InputArea';
import '../styles/Chat.css';

const ChatContainer = () => {
  const { messages, isLoading, streamingMessage, sendMessage, clearChat } = useChat();

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>💬 Claude AI Chat</h1>
        <button onClick={clearChat} className="clear-button">
          🗑️ Очистить
        </button>
      </div>

      <MessageList
        messages={messages}
        streamingMessage={streamingMessage}
        isLoading={isLoading}
      />

      <InputArea
        onSendMessage={sendMessage}
        isLoading={isLoading}
      />
    </div>
  );
};

export default ChatContainer;
