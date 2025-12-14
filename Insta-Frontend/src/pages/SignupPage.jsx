import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", { username, email, password });
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response.data.message || "Signup failed");
    }
  };

  return (
    <div>
      <h1>Signup</h1>
      <form onSubmit={handleSignup}>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" required/>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required/>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
