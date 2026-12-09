import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [health, setHealth] = useState("Checking...");
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/health")
      .then((res) => {
        setHealth(res.data.message);
      })
      .catch(() => {
        setHealth("Backend unavailable");
      });

    const token = localStorage.getItem("token");

    if (token) {
      api.get("/auth/me")
        .then((res) => {
          setUser(res.data.data.user);
        })
        .catch(() => {
          localStorage.removeItem("token");
        });
    }
  }, []);

  return (
    <main className="min-h-screen p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">
          AI HR Outreach Automation
        </h1>

        <p className="mt-3 text-gray-500">
          Manage HR contacts, job profiles,
          resumes and email campaigns.
        </p>

        <div className="mt-8 rounded-lg bg-gray-50 p-5">
          <h2 className="font-semibold">
            Backend Status
          </h2>

          <p className="mt-2 text-green-700">
            {health}
          </p>
        </div>

        {user && (
          <div className="mt-5">
            Welcome, {user.name}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;