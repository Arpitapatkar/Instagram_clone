import { useState } from "react";
import API from "../services/api";
import CommentForm from "./CommentForm";

export default function PostCard({ post, refreshFeed }) {
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    await API.post(`/posts/${post._id}/like`);
    setLiked(true);
    refreshFeed();
  };

  return (
    <div style={{ border:"1px solid #ccc", padding:"10px", margin:"10px" }}>
      <h3>{post.user.username}</h3>
      <img src={post.image} alt="post" width="300" />
      <p>{post.caption}</p>
      <p>Likes: {post.likes.length}</p>
      <button onClick={handleLike} disabled={liked}>Like</button>
      <CommentForm postId={post._id} refreshFeed={refreshFeed} />
      <div>
        {post.comments.map(c => (
          <p key={c._id}><b>{c.user.username}</b>: {c.text}</p>
        ))}
      </div>
    </div>
  );
}
