import React, { useState } from 'react';
import './App.css';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/jokes/programming/random');
      const data = await response.json();
      setJoke(data[0]); // API returns an array with 1 object
    } catch (error) {
      console.error('Failed to fetch joke:', error);
      setJoke({ setup: 'Oops!', punchline: 'Something went wrong.' });
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>🎉 Joke Bucket</h1>
      <button onClick={fetchJoke}>Get a Programming Joke</button>

      {loading && <p>Loading...</p>}

      {joke && (
        <div className="joke">
          <p><strong>Setup:</strong> {joke.setup}</p>
          <p><strong>Punchline:</strong> {joke.punchline}</p>
        </div>
      )}
    </div>
  );
}

export default App;
