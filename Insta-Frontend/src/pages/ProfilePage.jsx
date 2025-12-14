import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function ProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);

  const fetchProfile = async () => {
    const res = await API.get(`/users/${id}`);
    setUser(res.data.user);
    setPosts(res.data.posts);
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleFollow = async () => {
    await API.post(`/users/follow/${id}`);
    fetchProfile();
  };

  const handleUnfollow = async () => {
    await API.post(`/users/unfollow/${id}`);
    fetchProfile();
  };

  return (
    <div>
      <Navbar />
      <h1>{user.username}</h1>
      <p>Followers: {user.followers?.length}</p>
      <p>Following: {user.following?.length}</p>
      <button onClick={handleFollow}>Follow</button>
      <button onClick={handleUnfollow}>Unfollow</button>

      <h2>Posts</h2>
      {posts.map(p => (
        <div key={p._id}>
          <img src={p.image} alt="post" width="200"/>
          <p>{p.caption}</p>
        </div>
      ))}
    </div>
  );
}
