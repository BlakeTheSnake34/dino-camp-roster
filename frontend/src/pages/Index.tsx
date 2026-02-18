import { useState, useEffect } from "react";
import CamperCard from "@/components/CamperCard";

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

const API = "/api";

const Index = () => {
  const [campers, setCampers] = useState<Camper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    fetch(`${API}/users`)
      .then((res) => {
        if (!res.ok) throw new Error("Server returned an error");
        return res.json();
      })
      .then((users: { id: number; name: string; username: string | null; emoji: string | null }[]) => {
        setCampers(
          users.map((u) => ({
            id: u.id,
            name: u.name,
            username: u.username ?? "",
            emoji: u.emoji ?? "🦕",
          }))
        );
      })
      .catch(() => {
        setError(
          "Couldn't load campers. Make sure the backend is running (npm run dev:backend) and the database is set up. See README for setup steps."
        );
        setCampers([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateUsername = async (id: number, newUsername: string) => {
    setSaveError(null);
    try {
      const res = await fetch(`${API}/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save");
      }
      const updated = await res.json();
      setCampers((prev) =>
        prev.map((c) => (c.id === id ? { ...c, username: updated.username ?? newUsername } : c))
      );
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save. Is the backend running?");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}
        {saveError && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
            {saveError}
          </div>
        )}
        {loading && <p className="text-muted-foreground text-center">Loading campers…</p>}
        {!loading && campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
