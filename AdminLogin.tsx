import { useState } from "react";
import { setAdminSession } from "./useAdminAuth";

const CREDENTIALS = { username: "admin", password: "specduel2024" };

export default function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (username === CREDENTIALS.username && password === CREDENTIALS.password) {
        setAdminSession();
        onLogin();
      } else {
        setError("Invalid username or password.");
      }
      setLoading(false);
    }, 400);
  }

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-2xl font-extrabold mb-1">
            <span className="text-[#FF9900]">Electro</span>
            <span className="text-white">Compare</span>
          </div>
          <p className="text-gray-400 text-sm">Admin Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#161b22] rounded-lg border border-[#30363d] p-6 space-y-4">
          <h1 className="text-white font-semibold text-lg mb-2">Sign in</h1>

          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 text-sm rounded px-3 py-2">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-300 mb-1">Username</label>
            <input
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900] transition-colors"
              placeholder="Username"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900] transition-colors"
              placeholder="Password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF9900] hover:bg-[#e88a00] disabled:opacity-60 text-black font-semibold rounded px-4 py-2.5 text-sm transition-colors"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-6">
          ElectroCompare Admin &mdash; Authorized access only
        </p>
      </div>
    </div>
  );
}
