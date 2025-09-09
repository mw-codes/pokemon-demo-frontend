import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getRandomOpponent,
  generateMoves,
  calculateDamage,
  getTypeEffectiveness,
} from "../utils/battleLogic";

function BattlePage() {
  const navigate = useNavigate();
  const [roster, setRoster] = useState([]);
  const [currentPokemon, setCurrentPokemon] = useState(null);
  const [opponent, setOpponent] = useState(null);
  const [playerHP, setPlayerHP] = useState(100);
  const [opponentHP, setOpponentHP] = useState(100);
  const [playerMaxHP, setPlayerMaxHP] = useState(100);
  const [opponentMaxHP, setOpponentMaxHP] = useState(100);
  const [battleLog, setBattleLog] = useState([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [battleStatus, setBattleStatus] = useState("selecting"); // selecting, battling, victory, defeat
  const [moves, setMoves] = useState([]);
  const [score, setScore] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  useEffect(() => {
    // Lade Roster
    const savedRoster = JSON.parse(localStorage.getItem("roster") || "[]");
    if (savedRoster.length === 0) {
      alert("You need Pokemon in your roster to battle!");
      navigate("/roster");
      return;
    }
    setRoster(savedRoster);
  }, [navigate]);

  const startBattle = async (selectedPokemon) => {
    setCurrentPokemon(selectedPokemon);
    setBattleStatus("loading");

    // Gegner laden
    const opp = await getRandomOpponent();
    setOpponent(opp);

    // HP setzen
    const playerHPStat =
      selectedPokemon.stats.find((s) => s.name === "hp")?.value || 100;
    const oppHPStat = opp.stats.find((s) => s.name === "hp")?.value || 100;

    setPlayerMaxHP(playerHPStat);
    setOpponentMaxHP(oppHPStat);
    setPlayerHP(playerHPStat);
    setOpponentHP(oppHPStat);

    // Moves generieren
    const playerMoves = generateMoves(selectedPokemon);
    setMoves(playerMoves);

    // Battle starten
    setBattleStatus("battling");
    setBattleLog([`Battle started! ${selectedPokemon.name} vs ${opp.name}!`]);

    // Wer fängt an? (Speed-basiert)
    const playerSpeed =
      selectedPokemon.stats.find((s) => s.name === "speed")?.value || 50;
    const oppSpeed = opp.stats.find((s) => s.name === "speed")?.value || 50;
    setIsPlayerTurn(playerSpeed >= oppSpeed);
  };

  const handleMove = (move) => {
    if (!isPlayerTurn || battleStatus !== "battling") return;

    // Player Attack
    const result = calculateDamage(currentPokemon, opponent, move);
    const newOppHP = Math.max(0, opponentHP - result.damage);
    setOpponentHP(newOppHP);

    let effectivenessText = "";
    if (result.effectiveness > 1) effectivenessText = "It's super effective!";
    else if (result.effectiveness < 1)
      effectivenessText = "It's not very effective...";

    setBattleLog((prev) => [
      ...prev,
      `${currentPokemon.name} used ${move.name}! Dealt ${result.damage} damage. ${effectivenessText}`,
    ]);

    if (newOppHP <= 0) {
      // Victory!
      handleVictory();
      return;
    }

    // Opponent Turn (nach Delay)
    setIsPlayerTurn(false);
    setTimeout(() => opponentAttack(), 1500);
  };

  const opponentAttack = () => {
    const oppMoves = generateMoves(opponent);
    const randomMove = oppMoves[Math.floor(Math.random() * oppMoves.length)];

    const result = calculateDamage(opponent, currentPokemon, randomMove);
    const newPlayerHP = Math.max(0, playerHP - result.damage);
    setPlayerHP(newPlayerHP);

    setBattleLog((prev) => [
      ...prev,
      `${opponent.name} used ${randomMove.name}! Dealt ${result.damage} damage.`,
    ]);

    if (newPlayerHP <= 0) {
      // Defeat
      handleDefeat();
      return;
    }

    setIsPlayerTurn(true);
  };

  const handleVictory = () => {
    setBattleStatus("victory");
    const earnedPoints = Math.floor(100 + opponentMaxHP * 0.5);
    setScore((prev) => prev + earnedPoints);
    setWins((prev) => prev + 1);
    setBattleLog((prev) => [
      ...prev,
      `Victory! You earned ${earnedPoints} points!`,
    ]);
  };

  const handleDefeat = () => {
    setBattleStatus("defeat");
    setLosses((prev) => prev + 1);
    setBattleLog((prev) => [...prev, "Defeat! Better luck next time!"]);
  };

  const nextBattle = async () => {
    const opp = await getRandomOpponent();
    setOpponent(opp);

    const oppHPStat = opp.stats.find((s) => s.name === "hp")?.value || 100;
    setOpponentMaxHP(oppHPStat);
    setOpponentHP(oppHPStat);
    setPlayerHP(playerMaxHP);

    setBattleStatus("battling");
    setBattleLog([
      `New challenger appeared! ${currentPokemon.name} vs ${opp.name}!`,
    ]);
    setIsPlayerTurn(true);
  };

  const saveToLeaderboard = async () => {
    const username = prompt("Enter your name for the leaderboard:");
    if (!username) return;

    try {
      const response = await fetch("http://localhost:3001/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          score,
          wins,
          losses,
        }),
      });

      if (response.ok) {
        alert("Score saved to leaderboard!");
        navigate("/leaderboard");
      }
    } catch (error) {
      console.error("Error saving score:", error);
      alert("Failed to save score. Try again!");
    }
  };

  // Pokemon Selection Screen
  if (battleStatus === "selecting") {
    return (
      <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
        <h1>Choose Your Fighter!</h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {roster.map((pokemon) => (
            <div
              key={pokemon.id}
              onClick={() => startBattle(pokemon)}
              style={{
                background: "white",
                borderRadius: "15px",
                padding: "20px",
                cursor: "pointer",
                transition: "transform 0.3s",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <img
                src={pokemon.sprite}
                alt={pokemon.name}
                style={{
                  width: "100px",
                  height: "100px",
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
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Loading
  if (battleStatus === "loading") {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Loading opponent...</h2>
      </div>
    );
  }

  // Battle Screen
  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      {/* Score Display */}
      <div
        style={{
          background: "linear-gradient(90deg, #667eea, #764ba2)",
          color: "white",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-around",
          fontSize: "18px",
        }}
      >
        <div>
          Score: <strong>{score}</strong>
        </div>
        <div>
          Wins: <strong>{wins}</strong>
        </div>
        <div>
          Losses: <strong>{losses}</strong>
        </div>
      </div>

      {/* Battle Arena */}
      <div
        style={{
          background: "linear-gradient(to bottom, #87CEEB, #98D8C8)",
          borderRadius: "20px",
          padding: "30px",
          minHeight: "400px",
        }}
      >
        {/* Opponent */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3 style={{ textTransform: "capitalize" }}>{opponent?.name}</h3>
            <div
              style={{
                background: "#333",
                borderRadius: "10px",
                padding: "5px",
                width: "200px",
                marginTop: "5px",
              }}
            >
              <div
                style={{
                  background:
                    opponentHP > 50
                      ? "#4CAF50"
                      : opponentHP > 20
                      ? "#FFA500"
                      : "#FF4444",
                  width: `${(opponentHP / opponentMaxHP) * 100}%`,
                  height: "20px",
                  borderRadius: "5px",
                  transition: "width 0.5s",
                }}
              />
            </div>
            <p style={{ marginTop: "5px" }}>
              HP: {opponentHP}/{opponentMaxHP}
            </p>
          </div>
          <img
            src={opponent?.sprite}
            alt={opponent?.name}
            style={{
              width: "150px",
              height: "150px",
              filter: opponentHP <= 0 ? "grayscale(100%)" : "none",
            }}
          />
        </div>

        {/* Player */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "100px",
          }}
        >
          <img
            src={currentPokemon?.sprite}
            alt={currentPokemon?.name}
            style={{
              width: "150px",
              height: "150px",
              filter: playerHP <= 0 ? "grayscale(100%)" : "none",
            }}
          />
          <div>
            <h3 style={{ textTransform: "capitalize", textAlign: "right" }}>
              {currentPokemon?.name}
            </h3>
            <div
              style={{
                background: "#333",
                borderRadius: "10px",
                padding: "5px",
                width: "200px",
                marginTop: "5px",
              }}
            >
              <div
                style={{
                  background:
                    playerHP > 50
                      ? "#4CAF50"
                      : playerHP > 20
                      ? "#FFA500"
                      : "#FF4444",
                  width: `${(playerHP / playerMaxHP) * 100}%`,
                  height: "20px",
                  borderRadius: "5px",
                  transition: "width 0.5s",
                }}
              />
            </div>
            <p style={{ marginTop: "5px", textAlign: "right" }}>
              HP: {playerHP}/{playerMaxHP}
            </p>
          </div>
        </div>
      </div>

      {/* Battle Controls */}
      {battleStatus === "battling" && (
        <div
          style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            marginTop: "20px",
          }}
        >
          <h3>Choose your move!</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "10px",
              marginTop: "15px",
            }}
          >
            {moves.map((move, index) => (
              <button
                key={index}
                onClick={() => handleMove(move)}
                disabled={!isPlayerTurn}
                style={{
                  padding: "15px",
                  background: isPlayerTurn ? "#4CAF50" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: isPlayerTurn ? "pointer" : "not-allowed",
                  fontSize: "16px",
                  transition: "all 0.3s",
                }}
              >
                <div>{move.name}</div>
                <div style={{ fontSize: "12px", marginTop: "5px" }}>
                  Power: {move.power} | Type: {move.type}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Victory/Defeat Screen */}
      {(battleStatus === "victory" || battleStatus === "defeat") && (
        <div
          style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              color: battleStatus === "victory" ? "#4CAF50" : "#FF4444",
              fontSize: "36px",
            }}
          >
            {battleStatus === "victory" ? "🎉 VICTORY!" : "😢 DEFEAT"}
          </h2>

          <div
            style={{
              marginTop: "30px",
              display: "flex",
              gap: "20px",
              justifyContent: "center",
            }}
          >
            {battleStatus === "victory" && (
              <button
                onClick={nextBattle}
                style={{
                  padding: "15px 30px",
                  background: "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                Next Battle
              </button>
            )}

            <button
              onClick={saveToLeaderboard}
              style={{
                padding: "15px 30px",
                background: "linear-gradient(90deg, #667eea, #764ba2)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Save Score ({score} pts)
            </button>

            <button
              onClick={() => navigate("/roster")}
              style={{
                padding: "15px 30px",
                background: "#666",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Change Team
            </button>
          </div>
        </div>
      )}

      {/* Battle Log */}
      <div
        style={{
          background: "#f5f5f5",
          borderRadius: "15px",
          padding: "20px",
          marginTop: "20px",
          maxHeight: "200px",
          overflowY: "auto",
        }}
      >
        <h4>Battle Log:</h4>
        {battleLog.map((log, index) => (
          <p key={index} style={{ margin: "5px 0" }}>
            {log}
          </p>
        ))}
      </div>
    </div>
  );
}

export default BattlePage;
