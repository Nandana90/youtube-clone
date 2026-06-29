import {
  FaHome,
  FaFire,
  FaMusic,
  FaGamepad,
  FaNewspaper,
  FaFootballBall
} from "react-icons/fa";

function Sidebar({ category, setCategory }) {
  return (
    <aside className="sidebar">

      <div className={category === "Trending" ? "menu active" : "menu"} onClick={() => setCategory("Trending")}>
        <FaHome />
        <span>Home</span>
      </div>

      <div className={category === "Music" ? "menu active" : "menu"} onClick={() => setCategory("Music")}>
        <FaMusic />
        <span>Music</span>
      </div>

      <div className={category === "Gaming" ? "menu active" : "menu"} onClick={() => setCategory("Gaming")}>
        <FaGamepad />
        <span>Gaming</span>
      </div>

      <div className={category === "News" ? "menu active" : "menu"} onClick={() => setCategory("News")}>
        <FaNewspaper />
        <span>News</span>
      </div>

      <div className={category === "Sports" ? "menu active" : "menu"} onClick={() => setCategory("Sports")}>
        <FaFootballBall />
        <span>Sports</span>
      </div>

    </aside>
  );
}

export default Sidebar;