import { useState } from "react";
import axios from "axios";
import "./App.css";   // import the SCSS file

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:5000/${mode}`, {
        email,
        password,
      });
      alert(res.data.message);
    } catch (err) {
      alert("Error: " + (err as any).response?.data?.message || err);
    }
  };

  return (
    <div className="fullscreen-bg min-h-screen flex items-center justify-center">
      <div className="card">
        <h2 className="text-2xl font-semibold text-center mb-4">
          {mode === "login" ? "Login" : "Register"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="input-field"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="input-field"
          />

          <button type="submit" className="btn-animated w-full mt-2">
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-600">
          {mode === "login" ? "No account?" : "Already have one?"}{" "}
          <button
            onClick={() =>
              setMode(mode === "login" ? "register" : "login")
            }
            className="underline hover:text-$primary"
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;