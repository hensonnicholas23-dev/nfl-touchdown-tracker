import React, { useEffect, useState } from 'react';

export default function App() {
  const [touchdowns, setTouchdowns] = useState([]);

  useEffect(() => {
    // Fake live data until you connect a real API
    const interval = setInterval(() => {
      setTouchdowns(prev => [
        ...prev,
        { team: 'Team ' + (prev.length + 1), player: 'Player ' + (prev.length + 1), time: new Date().toLocaleTimeString() }
      ]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontFamily: 'Arial', padding: '20px' }}>
      <h1>🏈 NFL Touchdown Tracker</h1>
      {touchdowns.length === 0 ? (
        <p>No touchdowns yet...</p>
      ) : (
        <ul>
          {touchdowns.map((td, i) => (
            <li key={i}>
              <strong>{td.team}</strong> - {td.player} ({td.time})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
