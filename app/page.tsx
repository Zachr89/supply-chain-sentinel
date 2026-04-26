"use client";

import { useState, useEffect } from "react";
import { Shield, Trophy, Target, Lock, AlertTriangle, CheckCircle } from "lucide-react";
import ChallengeRunner from "@/components/ChallengeRunner";
import Leaderboard from "@/components/Leaderboard";
import { CHALLENGES } from "@/lib/challenges";
import Confetti from "react-confetti";

export default function Home() {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const FREE_CHALLENGE_LIMIT = 5;

  useEffect(() => {
    // Load progress from localStorage
    const saved = localStorage.getItem("supply-chain-progress");
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedChallenges(data.completed || []);
      setIsPremium(data.premium || false);
    }
  }, []);

  const handleChallengeComplete = (challengeId: number, timeTaken: number) => {
    if (!completedChallenges.includes(challengeId)) {
      const newCompleted = [...completedChallenges, challengeId];
      setCompletedChallenges(newCompleted);
      
      // Save progress
      localStorage.setItem("supply-chain-progress", JSON.stringify({
        completed: newCompleted,
        premium: isPremium,
        times: { ...getCompletionTimes(), [challengeId]: timeTaken }
      }));

      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  };

  const getCompletionTimes = () => {
    const saved = localStorage.getItem("supply-chain-progress");
    if (saved) {
      return JSON.parse(saved).times || {};
    }
    return {};
  };

  const canAccessChallenge = (index: number) => {
    return isPremium || index < FREE_CHALLENGE_LIMIT;
  };

  const handleUpgrade = async () => {
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: "premium" })
      });
      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to initiate checkout. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {showConfetti && <Confetti />}
      
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">Supply Chain Sentinel</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="badge bg-gray-800">
              <Trophy className="w-4 h-4 text-yellow-500" />
              {completedChallenges.length}/{CHALLENGES.length}
            </div>
            {!isPremium && (
              <button
                onClick={handleUpgrade}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition"
              >
                Unlock All Challenges
              </button>
            )}
            <button
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
            >
              Leaderboard
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Challenge List Sidebar */}
          <div className="lg:col-span-1">
            <div className="gradient-border">
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Challenges
                </h2>
                <div className="space-y-2">
                  {CHALLENGES.map((challenge, index) => {
                    const isCompleted = completedChallenges.includes(challenge.id);
                    const isLocked = !canAccessChallenge(index);
                    const isCurrent = currentChallenge === index;

                    return (
                      <button
                        key={challenge.id}
                        onClick={() => !isLocked && setCurrentChallenge(index)}
                        disabled={isLocked}
                        className={`w-full text-left p-3 rounded-lg transition ${
                          isCurrent
                            ? "bg-primary text-white"
                            : isCompleted
                            ? "bg-success/20 text-success"
                            : isLocked
                            ? "bg-gray-800/50 text-gray-500 cursor-not-allowed"
                            : "bg-gray-800 hover:bg-gray-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {isLocked ? (
                              <Lock className="w-4 h-4" />
                            ) : isCompleted ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <AlertTriangle className="w-4 h-4" />
                            )}
                            <span className="text-sm font-semibold">
                              {index + 1}. {challenge.title}
                            </span>
                          </div>
                          <span className={`badge text-xs ${
                            challenge.difficulty === "easy"
                              ? "bg-success/20 text-success"
                              : challenge.difficulty === "medium"
                              ? "bg-warning/20 text-warning"
                              : "bg-danger/20 text-danger"
                          }`}>
                            {challenge.difficulty}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {!isPremium && (
                  <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                    <p className="text-sm text-gray-300 mb-3">
                      🔒 Unlock challenges {FREE_CHALLENGE_LIMIT + 1}-{CHALLENGES.length} + future scenarios
                    </p>
                    <button
                      onClick={handleUpgrade}
                      className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition text-sm"
                    >
                      Upgrade to Premium
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {showLeaderboard ? (
              <Leaderboard onClose={() => setShowLeaderboard(false)} />
            ) : (
              <ChallengeRunner
                challenge={CHALLENGES[currentChallenge]}
                onComplete={handleChallengeComplete}
                isLocked={!canAccessChallenge(currentChallenge)}
                onUnlock={handleUpgrade}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
