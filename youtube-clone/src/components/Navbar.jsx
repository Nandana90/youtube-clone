import { useState } from "react";
import { FaYoutube, FaSearch } from "react-icons/fa";

function Navbar({ setCategory }) {
  const [search, setSearch] = useState("");

  return (
    <nav className="navbar">

      <div className="logo">
        <FaYoutube />
        <h2>YouTube</h2>
      </div>

      <div className="search-box">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
        />

        <button onClick={() => setCategory(search)}>
          <FaSearch />
        </button>

      </div>

    </nav>
  );
}

export default Navbar;