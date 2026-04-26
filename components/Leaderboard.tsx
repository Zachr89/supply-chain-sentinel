"use client";

import { useState, useEffect } from "react";
import { Trophy, Medal, X, GitBranch } from "lucide-react";

interface LeaderboardEntry {
  username: string;
  challenges: number;
  totalTime: number;
  timestamp: number;
}

interface LeaderboardProps {
  onClose: () => void;
}

export default function Leaderboard({ onClose }: LeaderboardProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [username, setUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Load leaderboard from localStorage (in production, this would be a real API)
    const stored = localStorage.getItem("supply-chain-leaderboard");
    if (stored) {
      setEntries(JSON.parse(stored));
    }
  }, []);

  const handleSubmitScore = () => {
    if (!username.trim()) {
      alert("Please enter a username");
      return;
    }

    const progress = localStorage.getItem("supply-chain-progress");
    if (!progress) return;

    const { completed, times } = JSON.parse(progress);
    const totalTime = Object.values(times || {}).reduce((a: any, b: any) => a + b, 0);

    const newEntry: LeaderboardEntry = {
      username: username.trim(),
      challenges: completed.length,
      totalTime: totalTime as number,
      timestamp: Date.now(),
    };

    const newEntries = [...entries, newEntry].sort((a, b) => {
      if (b.challenges !== a.challenges) {
        return b.challenges - a.challenges;
      }
      return a.totalTime - b.totalTime;
    });

    setEntries(newEntries);
    localStorage.setItem("supply-chain-leaderboard", JSON.stringify(newEntries));
    setIsSubmitting(false);
    setUsername("");
  };

  const getMedalIcon = (rank: number) => {
    if (rank === 0) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 1) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-amber-700" />;
    return <span className="w-5 h-5 flex items-center justify-center text-gray-500">{rank + 1}</span>;
  };

  return (
    <div className="gradient-border">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            Global Leaderboard
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSubmitting ? (
          <button
            onClick={() => setIsSubmitting(true)}
            className="w-full mb-6 px-4 py-3 bg-primary rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
          >
            <GitBranch className="w-5 h-5" />
            Submit My Score
          </button>
        ) : (
          <div className="mb-6 p-4 bg-gray-800 rounded-lg">
            <input
              type="text"
              placeholder="Enter username (e.g., GitHub handle)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 rounded-lg mb-3 outline-none focus:ring-2 focus:ring-primary"
              onKeyDown={(e) => e.key === "Enter" && handleSubmitScore()}
            />
            <div className="flex gap-2">
              <button
                onClick={handleSubmitScore}
                className="flex-1 px-4 py-2 bg-success rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Submit
              </button>
              <button
                onClick={() => setIsSubmitting(false)}
                className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {entries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No scores yet. Be the first to complete challenges!</p>
            </div>
          ) : (
            entries.map((entry, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg flex items-center justify-between ${
                  index < 3 ? "bg-gradient-to-r from-gray-800 to-gray-700" : "bg-gray-800"
                }`}
              >
                <div className="flex items-center gap-4">
                  {getMedalIcon(index)}
                  <div>
                    <div className="font-semibold">{entry.username}</div>
                    <div className="text-sm text-gray-400">
                      {entry.challenges} challenges completed
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-gray-400">
                    {Math.floor(entry.totalTime / 60)}:{String(entry.totalTime % 60).padStart(2, "0")}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg text-sm text-gray-300">
          <p className="mb-2">
            <strong>Note:</strong> This is a local leaderboard. In production, scores would be
            submitted via GitHub PR to a public leaderboard repository for transparency.
          </p>
          <p className="text-xs text-gray-500">
            Rankings are based on: 1) Number of challenges completed, 2) Total time taken
          </p>
        </div>
      </div>
    </div>
  );
}
