import React, { useEffect, useRef } from 'react';
import Message from './Message';

const MessageList = ({ messages, streamingMessage, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  return (
    <div className="message-list">
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}

      {streamingMessage && (
        <div className="message assistant-message streaming">
          <div className="message-avatar">🤖</div>
          <div className="message-content">
            <div className="message-text">{streamingMessage}</div>
          </div>
        </div>
      )}

      {isLoading && !streamingMessage && (
        <div className="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
