'use client'
// pages/live.jsx
import { useEffect, useState } from "react";

export default function LivePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchAfl = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(" https://v1.afl.api-sports.io");
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Failed to fetch AFL data");
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchAfl();
  }, []);

  return (
    <div className="page" style={{ padding: 20 }}>
      <h1>Live</h1>
      <p>
        Live betting or live casino streams can be displayed in this section.
      </p>

      <h2 style={{ marginTop: 20 }}>AFL Data (from API-Sports)</h2>

      {loading && <p>Loading AFL data...</p>}
      {error && (
        <p style={{ color: "red", marginTop: 8 }}>
          Error loading AFL data: {error}
        </p>
      )}

      {data && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
          }}
        >
          {/* This structure depends on actual API response; assuming standard API-Sports shape */}
          <p>
            <strong>Results:</strong> {Array.isArray(data.response) ? data.response.length : 0}
          </p>

          {Array.isArray(data.response) && data.response.length > 0 && (
            <>
              <h3 style={{ marginTop: 10 }}>Sample leagues (first 5)</h3>
              <ul>
                {data.response.slice(0, 5).map((item, i) => (
                  <li key={i}>
                    {item.league?.name} ({item.country?.name})
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Debug raw JSON if you want */}
          {/* <pre style={{ marginTop: 12, fontSize: 12 }}>
            {JSON.stringify(data, null, 2)}
          </pre> */}
        </div>
      )}
    </div>
  );
}
