import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Loading Pokemon...");
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((res) => res.json())
      .then((data) => {
        console.log("Pokemon loaded:", data.results);
        setPokemon(data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading Pokemon:", error);
        setLoading(false);
      });
  }, []);

  const handlePokemonClick = (index) => {
    const pokemonId = index + 1;
    console.log(`Clicked Pokemon #${pokemonId}`);
    navigate(`/pokemon/${pokemonId}`);
  };

  if (loading)
    return (
      <h2 style={{ textAlign: "center", padding: "50px" }}>
        Loading Pokemon...
      </h2>
    );

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Pokemon Battle Arena</h1>
      <h2 style={{ textAlign: "center", color: "#666" }}>
        Click on a Pokemon to see details!
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {pokemon.map((poke, index) => (
          <div
            key={poke.name}
            onClick={() => handlePokemonClick(index)}
            style={{
              border: "2px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              cursor: "pointer",
              transition: "all 0.3s",
              background: "white",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.2)";
              e.currentTarget.style.borderColor = "#4CAF50";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
              e.currentTarget.style.borderColor = "#ddd";
            }}
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
                index + 1
              }.png`}
              alt={poke.name}
              style={{
                width: "96px",
                height: "96px",
                imageRendering: "pixelated",
              }}
            />
            <h3
              style={{
                textTransform: "capitalize",
                marginTop: "10px",
                fontSize: "16px",
                color: "#333",
              }}
            >
              {poke.name}
            </h3>
            <p
              style={{
                fontSize: "12px",
                color: "#999",
                marginTop: "5px",
              }}
            >
              #{String(index + 1).padStart(3, "0")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
