import React, { useState, useEffect } from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : ''; 
  }, [darkMode]);

  return (
    <div className="App">
      <div className="theme-toggle">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '🌞 Mode clair' : '🌙 Mode sombre'}
        </button>
      </div>
      <h1> Ma liste des tâches </h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
