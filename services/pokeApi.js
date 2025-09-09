const POKE_API_BASE = "https://pokeapi.co/api/v2";

// Hole Liste von Pokemon
export const getPokemonList = async (limit = 151, offset = 0) => {
  try {
    const response = await fetch(
      `${POKE_API_BASE}/pokemon?limit=${limit}&offset=${offset}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Pokemon list:", error);
    throw error;
  }
};

// Hole Pokemon Details
export const getPokemonDetails = async (idOrName) => {
  try {
    const response = await fetch(`${POKE_API_BASE}/pokemon/${idOrName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Pokemon details:", error);
    throw error;
  }
};

// Hole Pokemon Spezies Info (für Beschreibung)
export const getPokemonSpecies = async (idOrName) => {
  try {
    const response = await fetch(
      `${POKE_API_BASE}/pokemon-species/${idOrName}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Pokemon species:", error);
    throw error;
  }
};
