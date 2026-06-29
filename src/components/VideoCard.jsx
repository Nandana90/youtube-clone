import { Link } from "react-router-dom";

function VideoCard({ video }) {
  return (
    <Link
      to={`/video/${video.id.videoId}`}
      className="video-link"
    >
      <div className="card">

        <img
          src={video.snippet.thumbnails.high.url}
          alt={video.snippet.title}
        />

        <div className="info">

          <div className="channel-icon">
            {video.snippet.channelTitle[0]}
          </div>

          <div>

            <h4>{video.snippet.title}</h4>

            <p>{video.snippet.channelTitle}</p>

          </div>

        </div>

      </div>
    </Link>
  );
}

export default VideoCard;