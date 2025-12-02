import { useState, useCallback } from 'react';
import { sendMessageToClaudeStream } from '../services/claudeService';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    // Добавляем сообщение пользователя
    const newUserMessage = {
      role: 'user',
      content: userMessage,
      id: Date.now(),
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);
    setStreamingMessage('');

    // Подготавливаем историю для API
    const apiMessages = [...messages, newUserMessage].map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    let assistantMessage = '';

    await sendMessageToClaudeStream(
      apiMessages,
      // onChunk
      (chunk) => {
        assistantMessage += chunk;
        setStreamingMessage(assistantMessage);
      },
      // onComplete
      () => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: assistantMessage,
          id: Date.now() + 1,
        }]);
        setStreamingMessage('');
        setIsLoading(false);
      },
      // onError
      (error) => {
        console.error('Error:', error);
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'Извините, произошла ошибка. Попробуйте еще раз.',
          id: Date.now() + 1,
          isError: true,
        }]);
        setStreamingMessage('');
        setIsLoading(false);
      }
    );
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setStreamingMessage('');
  }, []);

  return {
    messages,
    isLoading,
    streamingMessage,
    sendMessage,
    clearChat,
  };
};
