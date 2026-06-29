import { useParams } from "react-router-dom";

function Video() {
  const { id } = useParams();

  return (
    <div className="player-page">

      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube Video"
        allowFullScreen
      />

    </div>
  );
}

export default Video;