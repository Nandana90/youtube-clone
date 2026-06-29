import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";
import { fetchVideos } from "../services/youtube";

function Home() {
  const [videos, setVideos] = useState([]);
  const [category, setCategory] = useState("Trending");

  useEffect(() => {
    async function loadVideos() {
      const data = await fetchVideos(category);
      setVideos(data);
    }

    loadVideos();
  }, [category]);

  return (
    <>
      <Navbar setCategory={setCategory} />

      <div className="layout">
        <Sidebar
          category={category}
          setCategory={setCategory}
        />

        <main className="videos">
          {videos.map((video) => (
            <VideoCard
              key={video.id.videoId}
              video={video}
            />
          ))}
        </main>
      </div>
    </>
  );
}

export default Home;