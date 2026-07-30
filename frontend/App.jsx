import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import TuningProfiles from './pages/TuningProfiles';
import Diagnostics from './pages/Diagnostics';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="App">
      <header className="app-header">
        <div className="logo">
          <h1>👑 King Tuner</h1>
          <p>Professional Car Tuning Solution</p>
        </div>
        <nav className="navbar">
          <button className={currentPage === 'dashboard' ? 'active' : ''} onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
          <button className={currentPage === 'profiles' ? 'active' : ''} onClick={() => setCurrentPage('profiles')}>Tuning Profiles</button>
          <button className={currentPage === 'diagnostics' ? 'active' : ''} onClick={() => setCurrentPage('diagnostics')}>Diagnostics</button>
        </nav>
      </header>

      <main className="app-content">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'profiles' && <TuningProfiles />}
        {currentPage === 'diagnostics' && <Diagnostics />}
      </main>

      <footer className="app-footer">
        <p>© 2024 King Tuner. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;