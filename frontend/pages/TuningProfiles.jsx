import React, { useState } from 'react';
import '../styles/TuningProfiles.css';

function TuningProfiles() {
  const [profiles, setProfiles] = useState([
    { id: 1, name: 'Stock Profile', type: 'Factory', boost: 0, gain: 0 },
    { id: 2, name: 'Street Tuning', type: 'Performance', boost: 5, gain: 15 },
    { id: 3, name: 'Track Mode', type: 'Extreme', boost: 15, gain: 45 }
  ]);

  const [newProfile, setNewProfile] = useState({ name: '', type: 'Performance', boost: 0, gain: 0 });

  const handleAddProfile = () => {
    if (newProfile.name.trim()) {
      setProfiles([...profiles, { id: profiles.length + 1, ...newProfile }]);
      setNewProfile({ name: '', type: 'Performance', boost: 0, gain: 0 });
    }
  };

  return (
    <div className="tuning-profiles">
      <h2>Tuning Profiles Manager</h2>
      <section className="create-profile">
        <h3>Create New Profile</h3>
        <div className="form-group">
          <input type="text" placeholder="Profile Name" value={newProfile.name} onChange={(e) => setNewProfile({...newProfile, name: e.target.value})} />
          <select value={newProfile.type} onChange={(e) => setNewProfile({...newProfile, type: e.target.value})}>
            <option>Stock</option><option>Performance</option><option>Extreme</option><option>Custom</option>
          </select>
          <input type="number" placeholder="Boost (PSI)" value={newProfile.boost} onChange={(e) => setNewProfile({...newProfile, boost: parseInt(e.target.value)})} />
          <input type="number" placeholder="Horsepower Gain" value={newProfile.gain} onChange={(e) => setNewProfile({...newProfile, gain: parseInt(e.target.value)})} />
          <button className="btn btn-primary" onClick={handleAddProfile}>Create Profile</button>
        </div>
      </section>
      <section className="profiles-list">
        <h3>Available Profiles</h3>
        <div className="profiles-grid">
          {profiles.map(profile => (
            <div key={profile.id} className="profile-card">
              <div className="profile-header"><h4>{profile.name}</h4><span className="profile-type">{profile.type}</span></div>
              <div className="profile-details"><p><strong>Boost:</strong> {profile.boost} PSI</p><p><strong>Power Gain:</strong> {profile.gain} HP</p></div>
              <div className="profile-actions"><button className="btn btn-sm btn-primary">Load</button><button className="btn btn-sm btn-secondary">Edit</button><button className="btn btn-sm btn-danger">Delete</button></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TuningProfiles;