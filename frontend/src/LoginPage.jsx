import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !email || !password) {
      alert("Enter username, email and password");
      return;
    }

    try {
      const res = await fetch("https://localhost:7193/api/Login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        const data = await res.json();
        navigate("/dashboard", { state: { username: data.username } });
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <>
      <input type="text" placeholder="Username" onChange={(e)=> setUsername(e.target.value)} />
      <input type="email" placeholder="Email" onChange={(e)=> setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e)=> setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </>
  );
}

export default Login;