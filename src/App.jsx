import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PokemonDetailsPage from "./pages/PokemonDetailsPage";
import MyRosterPage from "./pages/MyRosterPage";
import BattlePage from "./pages/BattlePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header></Header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:id" element={<PokemonDetailsPage />} />
        <Route path="/roster" element={<MyRosterPage />} />
        <Route path="/battle" element={<BattlePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
      <Footer></Footer>
    </div>
  );
}

export default App;
