import { useState, useEffect } from "react";

function LeaderboardPage() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dein Backend aufrufen!
    fetch("http://localhost:3001/api/leaderboard")
      .then((res) => res.json())
      .then((data) => {
        setScores(data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading Leaderboard...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>🏆 Leaderboard</h1>

      {scores.length === 0 ? (
        <p>No scores yet. Be the first to play!</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #ddd" }}>
              <th style={{ padding: "10px", textAlign: "left" }}>Rank</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Player</th>
              <th style={{ padding: "10px", textAlign: "right" }}>Score</th>
              <th style={{ padding: "10px", textAlign: "center" }}>W/L</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((score, index) => (
              <tr key={score._id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : `#${index + 1}`}
                </td>
                <td style={{ padding: "10px", fontWeight: "bold" }}>
                  {score.username}
                </td>
                <td style={{ padding: "10px", textAlign: "right" }}>
                  {score.score}
                </td>
                <td style={{ padding: "10px", textAlign: "center" }}>
                  {score.wins}W / {score.losses}L
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "#f0f0f0",
          borderRadius: "10px",
        }}
      >
        <h3>🎮 How to Play</h3>
        <ol>
          <li>Choose your Pokemon team</li>
          <li>Battle against random opponents</li>
          <li>Win battles to earn points</li>
          <li>Climb the leaderboard!</li>
        </ol>
      </div>
    </div>
  );
}

export default LeaderboardPage;
