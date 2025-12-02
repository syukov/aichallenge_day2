const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const sendMessageToClaude = async (messages) => {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  const data = await response.json();
  return data.content;
};
