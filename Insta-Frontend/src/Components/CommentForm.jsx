import { useState } from "react";
import API from "../services/api";

export default function CommentForm({ postId, refreshFeed }) {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text) return;
    await API.post(`/posts/${postId}/comment`, { text });
    setText("");
    refreshFeed();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Add a comment..." 
        value={text} 
        onChange={e => setText(e.target.value)} 
      />
      <button type="submit">Post</button>
    </form>
  );
}
