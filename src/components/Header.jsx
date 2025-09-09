import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <h1>Pokémon Battle Arena</h1>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/roster">My Roster</Link>
          </li>
          <li>
            <Link to="/battle">Battle</Link>
          </li>
          <li>
            <Link to="/leaderboard">Leaderboard</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
