import React, { useState } from 'react';

function TuningProfiles() {
  const [profiles] = useState([
    {id: 1, name: 'Stock', boost: 0, gain: 0},
    {id: 2, name: 'Street Tuning', boost: 5, gain: 15},
    {id: 3, name: 'Track Mode', boost: 15, gain: 45}
  ]);

  return (
    <div>
      <h2>Tuning Profiles</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem'}}>
        {profiles.map(p => (
          <div key={p.id} style={{padding: '1rem', background: '#1e3c72', borderRadius: '8px', color: 'white'}}>
            <h3>{p.name}</h3>
            <p>Boost: {p.boost} PSI</p>
            <p>Power Gain: {p.gain} HP</p>
            <button style={{marginTop: '1rem', padding: '0.5rem 1rem', background: '#4ade80', color: '#1e3c72', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold'}}>Load Profile</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TuningProfiles;