import { Link } from "react-router-dom";

export default function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav style={{ display:"flex", justifyContent:"space-between", padding:"10px", borderBottom:"1px solid #ccc" }}>
      <div><Link to="/">Mini Instagram</Link></div>
      <div>
        <Link to="/">Feed</Link>{" | "}
        <Link to="/create-post">Create Post</Link>{" | "}
        <Link to="/profile/yourUserId">Profile</Link>{" | "}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
