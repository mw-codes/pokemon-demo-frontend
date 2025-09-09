import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <nav style={{ padding: "20px", background: "#f0f0f0" }}>
        <a href="/" style={{ margin: "0 10px" }}>
          Home
        </a>
        <a href="/leaderboard" style={{ margin: "0 10px" }}>
          Leaderboard
        </a>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </div>
  );
}

export default App;
