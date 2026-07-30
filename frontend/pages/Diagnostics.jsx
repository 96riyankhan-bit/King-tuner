import React, { useState } from 'react';

function Diagnostics() {
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState([]);

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setResults([
        {code: 'P0301', desc: 'Cylinder 1 Misfire Detected'},
        {code: 'P0128', desc: 'Coolant Thermostat Malfunction'}
      ]);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div>
      <h2>Vehicle Diagnostics</h2>
      <button onClick={startScan} disabled={isScanning} style={{padding: '0.75rem 1.5rem', background: '#4ade80', color: '#1e3c72', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold'}}>
        {isScanning ? 'Scanning...' : 'Start Diagnostic Scan'}
      </button>
      {results.length > 0 && (
        <div style={{marginTop: '2rem'}}>
          <h3 style={{color: 'white'}}>Scan Results</h3>
          {results.map((r, i) => (
            <div key={i} style={{padding: '1rem', background: '#1e3c72', color: 'white', borderRadius: '8px', marginBottom: '0.5rem', borderLeft: '4px solid #facc15'}}>
              <strong style={{color: '#facc15'}}>{r.code}</strong>: {r.desc}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Diagnostics;