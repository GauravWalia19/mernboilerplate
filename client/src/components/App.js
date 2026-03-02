import React, { useState } from 'react';
import logo from '../logo.svg';
import './styles/App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/v1/get');
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching data:', error);
      setData({ error: 'Failed to fetch data' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>client/src/App.js</code> and save to reload.
        </p>

        <button className="App-button" onClick={fetchData}>
          {loading ? 'Loading...' : 'Fetch API Data'}
        </button>

        {data && (
          <div className="App-data">
            <h3>API Response:</h3>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}

        <p>
          Edit <code>routes/api/crud.js</code> for adding Backend APIs.
        </p>
      </header>
    </div>
  );
}

export default App;