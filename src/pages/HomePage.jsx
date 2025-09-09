import { useState, useEffect } from "react";

function HomePage() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // PokeAPI aufrufen
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data.results);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading Pokemon...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎮 Pokemon Battle Arena</h1>
      <h2>Choose Your Pokemon!</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {pokemon.map((poke, index) => (
          <div
            key={poke.name}
            style={{
              border: "2px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              cursor: "pointer",
              transition: "transform 0.2s",
              ":hover": { transform: "scale(1.05)" },
            }}
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
                index + 1
              }.png`}
              alt={poke.name}
              style={{ width: "96px", height: "96px" }}
            />
            <h3 style={{ textTransform: "capitalize" }}>{poke.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
