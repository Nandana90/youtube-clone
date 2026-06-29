import axios from "axios";

const API_KEY = "AIzaSyDRFDG_ptsZWmgZtupz7NM9PUeV5I2BTzs";

const youtube = axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
});

export const fetchVideos = async (query = "Trending") => {
  const response = await youtube.get("/search", {
    params: {
      part: "snippet",
      maxResults: 12,
      q: query,
      type: "video",
      key: API_KEY,
    },
  });

  return response.data.items;
};