import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [theme, setTheme] = useState<string>('spiritual');
  const [quote, setQuote] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://daily-wisdom-backend.onrender.com/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme }),
      });
      const data = await response.json();
      setQuote(data.quote);
    } catch (error) {
      setQuote('Error generating wisdom.');
    }
    setLoading(false);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="flex gap-4 mb-6">
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1 className="text-3xl font-bold mb-4">🧘 Daily Wisdom Generator</h1>
        <select
          className="mb-4 p-2 border-2 border-blue-500 rounded"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="spiritual">Spiritual</option>
          <option value="motivational">Motivational</option>
          <option value="productivity">Productivity</option>
        </select>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Wisdom'}
        </button>
        {quote && (
          <div className="mt-6 p-4 bg-white rounded shadow w-full max-w-md text-center">
            <p className="text-lg italic">{quote}</p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
