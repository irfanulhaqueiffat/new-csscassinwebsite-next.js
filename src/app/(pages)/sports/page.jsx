'use client';


import { useState, useEffect } from "react";

export default function SportsPage() {
  const API = "http://localhost:3000";

  const [userId, setUserId] = useState(null);
  const [balance, setBalance] = useState(null);
  const [betPerLine, setBetPerLine] = useState(1);
  const [lastSpin, setLastSpin] = useState(null);

  // Auto login demo user
  useEffect(() => {
    fetch(`${API}/auth/demo-login`, { method: "POST" })
      .then(r => r.json())
      .then(data => {
        setUserId(data.userId);
        setBalance(data.balance);
      });
  }, []);

  const spin = async () => {
    const res = await fetch(`${API}/spin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, betPerLine }),
    });

    const data = await res.json();
    setLastSpin(data);
    setBalance(data.balanceAfter);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>sports</h1>
      <p>Testing Slot API inside the sports page.</p>

      {userId && (
        <>
          <p><b>User:</b> {userId}</p>
          <p><b>Balance:</b> {balance}</p>

          <div>
            <input
              type="number"
              value={betPerLine}
              onChange={(e) => setBetPerLine(Number(e.target.value))}
              min={1}
            />
            <button onClick={spin}>Spin</button>
          </div>
        </>
      )}

      {lastSpin && (
        <div style={{ marginTop: 20 }}>
          <h2>Spin Result</h2>
          <p><b>Total Win:</b> {lastSpin.totalWin}</p>

          <h3>Reels</h3>
          <table border="1" cellPadding="5">
            <tbody>
              {lastSpin.grid.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
