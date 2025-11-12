import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = `http://localhost:5000/${mode}`;
    const res = await axios.post(url, { email, password });
    alert(res.data.message);
  };

  return (
    <div className="bg-blue-500 min-h-screen flex flex-col justify-center items-center" >
      <h2>{mode === "login" ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: 8 }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: 8 }}
        />
        <button type="submit">{mode === "login" ? "Login" : "Register"}</button>
      </form>
      <p>
        {mode === "login" ? "No account?" : "Already have one?"}{" "}
        <button onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Register" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default App;
