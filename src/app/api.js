// pages/sports.jsx
import { useEffect, useState } from "react";

// Change this to your backend URL or use an env var
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

export default function SportsPage() {
  const [userId, setUserId] = useState(null);
  const [balance, setBalance] = useState(null);
  const [betPerLine, setBetPerLine] = useState(2);
  const [lastSpin, setLastSpin] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [error, setError] = useState("");

  // Auto demo-login on first load
  useEffect(() => {
    const loginDemoUser = async () => {
      try {
        setLoggingIn(true);
        setError("");
        const res = await fetch(`${API_BASE_URL}/auth/demo-login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Failed to login demo user");
        }

        const data = await res.json();
        setUserId(data.userId);
        setBalance(data.balance);
      } catch (err) {
        console.error(err);
        setError(err.message || "Login error");
      } finally {
        setLoggingIn(false);
      }
    };

    loginDemoUser();
  }, []);

  const refreshWallet = async () => {
    if (!userId) return;
    try {
      const res = await fetch(
        `${API_BASE_URL}/wallet?userId=${encodeURIComponent(userId)}`
      );
      if (!res.ok) {
        throw new Error("Failed to load wallet");
      }
      const data = await res.json();
      setBalance(data.balance);
    } catch (err) {
      console.error(err);
      setError(err.message || "Wallet error");
    }
  };

  const handleSpin = async () => {
    if (!userId) {
      setError("No user logged in");
      return;
    }

    if (!betPerLine || betPerLine <= 0) {
      setError("Bet per line must be greater than 0");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_BASE_URL}/spin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          betPerLine: Number(betPerLine),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Spin failed");
      }

      const data = await res.json();
      setLastSpin(data);
      setBalance(data.balanceAfter);
    } catch (err) {
      console.error(err);
      setError(err.message || "Spin error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ padding: "20px", maxWidth: 900, margin: "0 auto" }}>
      <h1>Sports</h1>
      <p>
        This is a frontend-only sports page. You can also test your slot-game API
        integration here.
      </p>

      {/* Status / Errors */}
      {error && (
        <div
          style={{
            marginTop: 12,
            padding: 10,
            borderRadius: 4,
            background: "#ffe5e5",
            color: "#a00",
          }}
        >
          {error}
        </div>
      )}

      {/* Login / Wallet section */}
      <section
        style={{
          marginTop: 20,
          padding: 16,
          border: "1px solid #ddd",
          borderRadius: 8,
        }}
      >
        <h2>Demo Wallet</h2>
        {loggingIn ? (
          <p>Logging in demo user...</p>
        ) : userId ? (
          <>
            <p>
              <strong>User ID:</strong> {userId}
            </p>
            <p>
              <strong>Balance:</strong>{" "}
              {balance !== null ? balance : "Loading..."}
            </p>
            <button onClick={refreshWallet} style={{ marginTop: 8 }}>
              Refresh balance
            </button>
          </>
        ) : (
          <p>Could not login demo user. Check API server.</p>
        )}
      </section>

      {/* Spin Controls */}
      <section
        style={{
          marginTop: 20,
          padding: 16,
          border: "1px solid #ddd",
          borderRadius: 8,
        }}
      >
        <h2>Spin Slot</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <label>
            Bet per line:{" "}
            <input
              type="number"
              min="1"
              value={betPerLine}
              onChange={(e) => setBetPerLine(Number(e.target.value))}
              style={{ width: 80 }}
            />
          </label>
          <button onClick={handleSpin} disabled={loading || !userId}>
            {loading ? "Spinning..." : "Spin"}
          </button>
        </div>
        <p style={{ marginTop: 8, fontSize: 14, color: "#555" }}>
          Total bet = betPerLine × 10 lines.
        </p>
      </section>

      {/* Last Spin Result */}
      {lastSpin && (
        <section
          style={{
            marginTop: 20,
            padding: 16,
            border: "1px solid #ddd",
            borderRadius: 8,
          }}
        >
          <h2>Last Spin Result</h2>
          <p>
            <strong>Round ID:</strong> {lastSpin.roundId}
          </p>
          <p>
            <strong>Total Bet:</strong> {lastSpin.totalBet} |{" "}
            <strong>Total Win:</strong> {lastSpin.totalWin}
          </p>
          <p>
            <strong>Balance Before:</strong> {lastSpin.balanceBefore} |{" "}
            <strong>After:</strong> {lastSpin.balanceAfter}
          </p>

          <h3>Grid</h3>
          <table
            style={{
              borderCollapse: "collapse",
              marginTop: 8,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <tbody>
              {lastSpin.grid.map((row, rIndex) => (
                <tr key={rIndex}>
                  {row.map((symbol, cIndex) => (
                    <td
                      key={cIndex}
                      style={{
                        border: "1px solid #ccc",
                        padding: "4px 8px",
                        textAlign: "center",
                        fontWeight:
                          symbol === "WILD" || symbol === "SCATTER"
                            ? "bold"
                            : "normal",
                      }}
                    >
                      {symbol}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: 16 }}>Wins</h3>
          {lastSpin.wins && lastSpin.wins.length > 0 ? (
            <ul>
              {lastSpin.wins.map((w, i) => (
                <li key={i}>
                  {w.type === "LINE" ? (
                    <>
                      Line {w.lineIndex + 1}: {w.count} x {w.symbol} →{" "}
                      <strong>{w.payout}</strong>
                    </>
                  ) : (
                    <>
                      {w.type} ({w.symbol}) x {w.count} →{" "}
                      <strong>{w.payout}</strong>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>No wins on this spin.</p>
          )}
        </section>
      )}
    </div>
  );
}
