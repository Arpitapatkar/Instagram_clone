import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await API.get("/feed");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <Navbar />
      <h1>Feed</h1>
      {posts.map(post => (
        <PostCard key={post._id} post={post} refreshFeed={fetchPosts} />
      ))}
    </div>
  );
}
