import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PokemonDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      });
  }, [id]);

  const addToRoster = () => {
    // Roster aus localStorage holen
    const roster = JSON.parse(localStorage.getItem("roster") || "[]");

    // Check ob schon im Roster
    if (roster.find((p) => p.id === pokemon.id)) {
      setMessage("⚠️ Already in your roster!");
      return;
    }

    // Check ob Roster voll (max 6)
    if (roster.length >= 6) {
      setMessage("❌ Roster is full! (Max 6 Pokemon)");
      return;
    }

    // Pokemon hinzufügen
    const pokemonData = {
      id: pokemon.id,
      name: pokemon.name,
      sprite: pokemon.sprites.front_default,
      types: pokemon.types.map((t) => t.type.name),
      stats: pokemon.stats.map((s) => ({
        name: s.stat.name,
        value: s.base_stat,
      })),
    };

    roster.push(pokemonData);
    localStorage.setItem("roster", JSON.stringify(roster));
    setMessage("✅ Added to roster!");

    setTimeout(() => {
      navigate("/roster");
    }, 1000);
  };

  if (loading) return <h2>Loading Pokemon details...</h2>;
  if (!pokemon) return <h2>Pokemon not found!</h2>;

  // Farben für Pokemon-Typen
  const typeColors = {
    normal: "#A8A878",
    fighting: "#C03028",
    flying: "#A890F0",
    poison: "#A040A0",
    ground: "#E0C068",
    rock: "#B8A038",
    bug: "#A8B820",
    ghost: "#705898",
    steel: "#B8B8D0",
    fire: "#F08030",
    water: "#6890F0",
    grass: "#78C850",
    electric: "#F8D030",
    psychic: "#F85888",
    ice: "#98D8D8",
    dragon: "#7038F8",
    dark: "#705848",
    fairy: "#EE99AC",
  };

  return (
    <div
      id="details"
      style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer",
          background: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        ← Back to Pokemon List
      </button>

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
          {/* Left: Image and basic info */}
          <div style={{ flex: "1", minWidth: "250px", textAlign: "center" }}>
            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              style={{ width: "200px", height: "200px" }}
            />
            <h1 style={{ textTransform: "capitalize", marginTop: "20px" }}>
              {pokemon.name}
            </h1>
            <p style={{ color: "#666", fontSize: "18px" }}>
              #{String(pokemon.id).padStart(3, "0")}
            </p>

            {/* Types */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
                marginTop: "20px",
              }}
            >
              {pokemon.types.map((type) => (
                <span
                  key={type.type.name}
                  style={{
                    background: typeColors[type.type.name] || "#68A090",
                    color: "white",
                    padding: "5px 15px",
                    borderRadius: "20px",
                    textTransform: "capitalize",
                    fontWeight: "bold",
                  }}
                >
                  {type.type.name}
                </span>
              ))}
            </div>

            {/* Physical stats */}
            <div
              style={{
                marginTop: "20px",
                background: "#f5f5f5",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              <p>
                <strong>Height:</strong> {pokemon.height / 10} m
              </p>
              <p>
                <strong>Weight:</strong> {pokemon.weight / 10} kg
              </p>
            </div>
          </div>

          {/* Right: Stats */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <h2>Base Stats</h2>
            {pokemon.stats.map((stat) => (
              <div key={stat.stat.name} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px",
                  }}
                >
                  <span style={{ textTransform: "capitalize" }}>
                    {stat.stat.name.replace("-", " ")}
                  </span>
                  <span style={{ fontWeight: "bold" }}>{stat.base_stat}</span>
                </div>
                <div
                  style={{
                    background: "#e0e0e0",
                    height: "20px",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${(stat.base_stat / 255) * 100}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, #4CAF50, #8BC34A)`,
                      borderRadius: "10px",
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Total Stats */}
            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                background: "#f0f0f0",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <strong>Total: </strong>
              <span style={{ fontSize: "24px", color: "#4CAF50" }}>
                {pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Add to Roster Button */}
        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <button
            onClick={addToRoster}
            style={{
              padding: "15px 40px",
              fontSize: "18px",
              background: "linear-gradient(90deg, #4CAF50, #8BC34A)",
              color: "white",
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Add to My Roster
          </button>

          {message && (
            <p
              style={{
                marginTop: "20px",
                fontSize: "18px",
                color: message.includes("✅")
                  ? "green"
                  : message.includes("❌")
                  ? "red"
                  : "orange",
              }}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PokemonDetailsPage;
