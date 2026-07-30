import React, { useState } from 'react';
import '../styles/Diagnostics.css';

function Diagnostics() {
  const [diagnostics, setDiagnostics] = useState([]);
  const [isScanning, setIsScanning] = useState(false);

  const startDiagnostics = () => {
    setIsScanning(true);
    setTimeout(() => {
      setDiagnostics([
        { id: 1, code: 'P0301', description: 'Cylinder 1 Misfire Detected', severity: 'warning' },
        { id: 2, code: 'P0128', description: 'Coolant Thermostat (Coolant Temp Malfunction)', severity: 'info' },
        { id: 3, code: 'C0285', description: 'Anti-lock Brake System Module Communication Error', severity: 'warning' }
      ]);
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="diagnostics">
      <h2>Vehicle Diagnostics</h2>
      <section className="diagnostics-control">
        <button className="btn btn-primary" onClick={startDiagnostics} disabled={isScanning}>
          {isScanning ? 'Scanning...' : 'Start Diagnostic Scan'}
        </button>
        <p>Scan your vehicle for error codes and performance issues</p>
      </section>
      {diagnostics.length > 0 && (
        <section className="diagnostics-results">
          <h3>Scan Results</h3>
          <div className="results-table">
            {diagnostics.map(diag => (
              <div key={diag.id} className={`diagnostic-item ${diag.severity}`}>
                <div className="diag-code">{diag.code}</div>
                <div className="diag-description">{diag.description}</div>
                <div className="diag-severity">{diag.severity.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="diagnostics-info">
        <h3>Common Diagnostic Codes</h3>
        <div className="codes-info">
          <div className="code-info-item"><strong>P-Codes:</strong> Powertrain (Engine, Transmission)</div>
          <div className="code-info-item"><strong>C-Codes:</strong> Chassis (ABS, Suspension)</div>
          <div className="code-info-item"><strong>B-Codes:</strong> Body (Lights, Windows)</div>
          <div className="code-info-item"><strong>U-Codes:</strong> Network Communication</div>
        </div>
      </section>
    </div>
  );
}

export default Diagnostics;