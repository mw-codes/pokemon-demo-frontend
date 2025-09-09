import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MyRosterPage() {
  const [roster, setRoster] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedRoster = JSON.parse(localStorage.getItem("roster") || "[]");
    setRoster(savedRoster);
  }, []);

  const removeFromRoster = (pokemonId) => {
    const newRoster = roster.filter((p) => p.id !== pokemonId);
    setRoster(newRoster);
    localStorage.setItem("roster", JSON.stringify(newRoster));
  };

  const clearRoster = () => {
    if (window.confirm("Are you sure you want to clear your entire roster?")) {
      setRoster([]);
      localStorage.removeItem("roster");
    }
  };

  const startBattle = () => {
    if (roster.length === 0) {
      alert("You need at least one Pokemon to battle!");
      return;
    }
    navigate("/battle");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1>My Roster</h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        {roster.length}/6 Pokemon in your team
      </p>

      {roster.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
            background: "#f5f5f5",
            borderRadius: "20px",
            marginTop: "40px",
          }}
        >
          <h2>Your roster is empty!</h2>
          <p style={{ marginTop: "20px", color: "#666" }}>
            Go to the home page and click on Pokemon to add them to your team.
          </p>
          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: "20px",
              padding: "10px 30px",
              background: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Choose Pokemon
          </button>
        </div>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            {roster.map((pokemon) => (
              <div
                key={pokemon.id}
                style={{
                  background: "white",
                  borderRadius: "15px",
                  padding: "20px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  position: "relative",
                }}
              >
                <button onClick={() => removeFromRoster(pokemon.id)}>
                  Remove
                </button>

                <img
                  src={pokemon.sprite}
                  alt={pokemon.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    margin: "0 auto",
                    display: "block",
                  }}
                />

                <h3
                  style={{
                    textAlign: "center",
                    textTransform: "capitalize",
                    marginTop: "10px",
                  }}
                >
                  {pokemon.name}
                </h3>

                <div
                  style={{
                    display: "flex",
                    gap: "5px",
                    justifyContent: "center",
                    marginTop: "10px",
                  }}
                >
                  {pokemon.types.map((type) => (
                    <span
                      key={type}
                      style={{
                        background: "#6890F0",
                        color: "white",
                        padding: "3px 10px",
                        borderRadius: "10px",
                        fontSize: "12px",
                        textTransform: "capitalize",
                      }}
                    >
                      {type}
                    </span>
                  ))}
                </div>

                {/* Mini Stats */}
                <div
                  style={{ marginTop: "15px", fontSize: "12px", color: "#666" }}
                >
                  {pokemon.stats.slice(0, 3).map((stat) => (
                    <div
                      key={stat.name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "3px",
                      }}
                    >
                      <span>{stat.name.toUpperCase().slice(0, 3)}</span>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "40px",
              display: "flex",
              gap: "20px",
              justifyContent: "center",
            }}
          >
            <button
              onClick={clearRoster}
              style={{
                padding: "12px 30px",
                background: "#ff4444",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Clear Roster
            </button>

            <button
              onClick={startBattle}
              style={{
                padding: "12px 40px",
                background: "linear-gradient(90deg, #f093fb, #f5576c)",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "18px",
                fontWeight: "bold",
              }}
            >
              ⚔️ Start Battle!
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default MyRosterPage;
