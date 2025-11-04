import React, { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  const fetchMessage = async () => {
    try {
      const response = await fetch('/api/hello'); // Relative path for proxying
      const data = await response.text();
      setMessage(data);
    } catch (error) {
      console.error('Error fetching message:', error);
    }
  };

  return (
    <div>
      <h1>Full Stack App</h1>
      <button onClick={fetchMessage}>Get Backend Message</button>
      <p>{message}</p>
    </div>
  );
}

export default App;