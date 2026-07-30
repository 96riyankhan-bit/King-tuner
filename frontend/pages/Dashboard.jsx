import React, { useState, useEffect } from 'react';

function Dashboard() {
  const [metrics, setMetrics] = useState({hp: 0, torque: 0, temp: 0});

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({hp: Math.random()*400, torque: Math.random()*500, temp: 80+Math.random()*40});
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Performance Dashboard</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem'}}>
        <div style={{padding: '1rem', background: '#1e3c72', borderRadius: '8px', color: 'white'}}>
          <p>Horsepower</p>
          <p style={{fontSize: '2rem', color: '#4ade80'}}>{metrics.hp.toFixed(1)} HP</p>
        </div>
        <div style={{padding: '1rem', background: '#1e3c72', borderRadius: '8px', color: 'white'}}>
          <p>Torque</p>
          <p style={{fontSize: '2rem', color: '#4ade80'}}>{metrics.torque.toFixed(1)} Nm</p>
        </div>
        <div style={{padding: '1rem', background: '#1e3c72', borderRadius: '8px', color: 'white'}}>
          <p>Engine Temp</p>
          <p style={{fontSize: '2rem', color: '#4ade80'}}>{metrics.temp.toFixed(1)}C</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;