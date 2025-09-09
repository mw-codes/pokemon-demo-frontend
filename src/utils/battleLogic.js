// Type-Effektivitäts-Matrix
const typeChart = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: {
    fire: 0.5,
    water: 0.5,
    grass: 2,
    ice: 2,
    bug: 2,
    rock: 0.5,
    dragon: 0.5,
    steel: 2,
  },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass: {
    fire: 0.5,
    water: 2,
    grass: 0.5,
    poison: 0.5,
    ground: 2,
    flying: 0.5,
    bug: 0.5,
    rock: 2,
    dragon: 0.5,
    steel: 0.5,
  },
  electric: {
    water: 2,
    electric: 0.5,
    grass: 0.5,
    ground: 0,
    flying: 2,
    dragon: 0.5,
  },
  ice: {
    fire: 0.5,
    water: 0.5,
    grass: 2,
    ice: 0.5,
    ground: 2,
    flying: 2,
    dragon: 2,
    steel: 0.5,
  },
  fighting: {
    normal: 2,
    ice: 2,
    poison: 0.5,
    flying: 0.5,
    psychic: 0.5,
    bug: 0.5,
    rock: 2,
    ghost: 0,
    dark: 2,
    steel: 2,
    fairy: 0.5,
  },
  poison: {
    grass: 2,
    poison: 0.5,
    ground: 0.5,
    rock: 0.5,
    ghost: 0.5,
    steel: 0,
    fairy: 2,
  },
  ground: {
    fire: 2,
    electric: 2,
    grass: 0.5,
    poison: 2,
    flying: 0,
    bug: 0.5,
    rock: 2,
    steel: 2,
  },
  flying: {
    electric: 0.5,
    grass: 2,
    fighting: 2,
    bug: 2,
    rock: 0.5,
    steel: 0.5,
  },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: {
    fire: 0.5,
    grass: 2,
    fighting: 0.5,
    poison: 0.5,
    flying: 0.5,
    psychic: 2,
    ghost: 0.5,
    dark: 2,
    steel: 0.5,
    fairy: 0.5,
  },
  rock: {
    fire: 2,
    ice: 2,
    fighting: 0.5,
    ground: 0.5,
    flying: 2,
    bug: 2,
    steel: 0.5,
  },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: {
    fire: 0.5,
    water: 0.5,
    electric: 0.5,
    ice: 2,
    rock: 2,
    steel: 0.5,
    fairy: 2,
  },
  fairy: {
    fire: 0.5,
    fighting: 2,
    poison: 0.5,
    dragon: 2,
    dark: 2,
    steel: 0.5,
  },
};

// Berechne Type-Effektivität
export const getTypeEffectiveness = (attackerType, defenderTypes) => {
  let multiplier = 1;

  defenderTypes.forEach((defType) => {
    if (
      typeChart[attackerType] &&
      typeChart[attackerType][defType] !== undefined
    ) {
      multiplier *= typeChart[attackerType][defType];
    }
  });

  return multiplier;
};

// Berechne Schaden
export const calculateDamage = (attacker, defender, move) => {
  // Basis-Schaden basierend auf Attack stat
  const attackStat =
    attacker.stats.find((s) => s.name === "attack")?.value || 50;
  const defenseStat =
    defender.stats.find((s) => s.name === "defense")?.value || 50;

  // Basis-Schaden-Formel (vereinfacht)
  let damage = Math.floor((attackStat / defenseStat) * move.power * 0.5);

  // Type-Effektivität
  const effectiveness = getTypeEffectiveness(move.type, defender.types);
  damage = Math.floor(damage * effectiveness);

  // Zufälliger Faktor (85-100%)
  const random = (85 + Math.floor(Math.random() * 16)) / 100;
  damage = Math.floor(damage * random);

  // Minimum 1 Schaden
  damage = Math.max(1, damage);

  return {
    damage,
    effectiveness,
    critical: Math.random() < 0.0625, // 6.25% Crit-Chance
  };
};

// Generiere Moves basierend auf Pokemon-Type
export const generateMoves = (pokemon) => {
  const moves = [];

  // Move 1: Starker Type-Move
  if (pokemon.types[0]) {
    moves.push({
      name: `${pokemon.types[0]} Strike`,
      type: pokemon.types[0],
      power: 90,
      accuracy: 95,
    });
  }

  // Move 2: Mittlerer Move
  moves.push({
    name: "Tackle",
    type: "normal",
    power: 50,
    accuracy: 100,
  });

  // Move 3: Starker aber ungenauer Move
  if (pokemon.types[1]) {
    moves.push({
      name: `${pokemon.types[1]} Blast`,
      type: pokemon.types[1],
      power: 120,
      accuracy: 70,
    });
  } else {
    moves.push({
      name: "Hyper Beam",
      type: "normal",
      power: 120,
      accuracy: 70,
    });
  }

  // Move 4: Status/Spezial Move
  moves.push({
    name: "Quick Attack",
    type: "normal",
    power: 40,
    accuracy: 100,
    priority: true,
  });

  return moves;
};

// Wähle zufälligen Gegner
export const getRandomOpponent = async () => {
  const randomId = Math.floor(Math.random() * 150) + 1; // Gen 1 Pokemon

  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${randomId}`
    );
    const data = await response.json();

    return {
      id: data.id,
      name: data.name,
      sprite: data.sprites.front_default,
      types: data.types.map((t) => t.type.name),
      stats: data.stats.map((s) => ({
        name: s.stat.name,
        value: s.base_stat,
      })),
    };
  } catch (error) {
    console.error("Error getting opponent:", error);
    // Fallback Pikachu
    return {
      id: 25,
      name: "pikachu",
      sprite:
        "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
      types: ["electric"],
      stats: [
        { name: "hp", value: 35 },
        { name: "attack", value: 55 },
        { name: "defense", value: 40 },
        { name: "special-attack", value: 50 },
        { name: "special-defense", value: 50 },
        { name: "speed", value: 90 },
      ],
    };
  }
};
