import { useState, useCallback } from 'react';
import { sendMessageToClaude } from '../services/claudeService';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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

    try {
      // Подготавливаем историю для API
      const apiMessages = [...messages, newUserMessage].map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const assistantContent = await sendMessageToClaude(apiMessages);

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: assistantContent,
        id: Date.now() + 1,
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Извините, произошла ошибка. Попробуйте еще раз.',
        id: Date.now() + 1,
        isError: true,
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    streamingMessage: '',
    sendMessage,
    clearChat,
  };
};
