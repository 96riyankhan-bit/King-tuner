import React, { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import TuningProfiles from './pages/TuningProfiles';
import Diagnostics from './pages/Diagnostics';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="App">
      <header className="app-header">
        <h1>King Tuner</h1>
        <nav className="navbar">
          <button className={currentPage === 'dashboard' ? 'active' : ''} onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
          <button className={currentPage === 'profiles' ? 'active' : ''} onClick={() => setCurrentPage('profiles')}>Profiles</button>
          <button className={currentPage === 'diagnostics' ? 'active' : ''} onClick={() => setCurrentPage('diagnostics')}>Diagnostics</button>
        </nav>
      </header>
      <main className="app-content">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'profiles' && <TuningProfiles />}
        {currentPage === 'diagnostics' && <Diagnostics />}
      </main>
    </div>
  );
}

export default App;