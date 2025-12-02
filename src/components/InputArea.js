import React, { useState } from 'react';

const InputArea = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="input-area" onSubmit={handleSubmit}>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Напишите сообщение..."
        disabled={isLoading}
        rows="1"
      />
      <button type="submit" disabled={!input.trim() || isLoading}>
        {isLoading ? '⏳' : '📤'}
      </button>
    </form>
  );
};

export default InputArea;
