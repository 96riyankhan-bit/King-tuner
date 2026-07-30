import React, { useEffect, useState } from 'react';
import '../styles/Dashboard.css';

function Dashboard() {
  const [metrics, setMetrics] = useState({
    horsepower: 0,
    torque: 0,
    fuelEfficiency: 0,
    engineTemp: 0,
    boostPressure: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        horsepower: Math.random() * 400,
        torque: Math.random() * 500,
        fuelEfficiency: Math.random() * 35,
        engineTemp: 80 + Math.random() * 40,
        boostPressure: Math.random() * 25
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <section className="performance-metrics">
        <h2>Real-Time Performance Metrics</h2>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-value">{metrics.horsepower.toFixed(1)}</div>
            <div className="metric-label">Horsepower (HP)</div>
            <div className="metric-bar"><div className="bar-fill" style={{width: `${(metrics.horsepower/400)*100}%`}}></div></div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{metrics.torque.toFixed(1)}</div>
            <div className="metric-label">Torque (Nm)</div>
            <div className="metric-bar"><div className="bar-fill" style={{width: `${(metrics.torque/500)*100}%`}}></div></div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{metrics.fuelEfficiency.toFixed(1)}</div>
            <div className="metric-label">Fuel Efficiency (MPG)</div>
            <div className="metric-bar"><div className="bar-fill" style={{width: `${(metrics.fuelEfficiency/35)*100}%`}}></div></div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{metrics.engineTemp.toFixed(1)}°C</div>
            <div className="metric-label">Engine Temperature</div>
            <div className="metric-bar"><div className="bar-fill" style={{width: `${(metrics.engineTemp/120)*100}%`}}></div></div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{metrics.boostPressure.toFixed(1)}</div>
            <div className="metric-label">Boost Pressure (PSI)</div>
            <div className="metric-bar"><div className="bar-fill" style={{width: `${(metrics.boostPressure/25)*100}%`}}></div></div>
          </div>
        </div>
      </section>
      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="btn btn-primary">Start Tuning Session</button>
          <button className="btn btn-secondary">Load Profile</button>
          <button className="btn btn-secondary">Export Data</button>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;