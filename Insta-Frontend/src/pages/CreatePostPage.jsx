import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function CreatePostPage() {
  const [image, setImage] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/posts", { image, caption });
    navigate("/");
  };

  return (
    <div>
      <Navbar />
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} required/><br/>
        <input type="text" placeholder="Caption" value={caption} onChange={e=>setCaption(e.target.value)}/><br/>
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
