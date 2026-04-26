"use client";

import { useState, useEffect } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import { Play, CheckCircle, XCircle, Info, Clock, Share2 } from "lucide-react";
import { Challenge } from "@/lib/challenges";
import { motion, AnimatePresence } from "framer-motion";

interface ChallengeRunnerProps {
  challenge: Challenge;
  onComplete: (challengeId: number, timeTaken: number) => void;
  isLocked: boolean;
  onUnlock: () => void;
}

export default function ChallengeRunner({
  challenge,
  onComplete,
  isLocked,
  onUnlock,
}: ChallengeRunnerProps) {
  const [showExplainer, setShowExplainer] = useState(false);
  const [testResults, setTestResults] = useState<Array<{ test: string; passed: boolean }>>([]);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setStartTime(Date.now());
    setTestResults([]);
    setShowExplainer(false);
    setIsComplete(false);
  }, [challenge.id]);

  useEffect(() => {
    if (isComplete) return;
    
    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, isComplete]);

  const handleRunTests = () => {
    // Simulate test execution
    const results = challenge.tests.map((test) => ({
      test,
      passed: Math.random() > 0.3, // In real impl, this would actually run the tests
    }));

    setTestResults(results);

    const allPassed = results.every((r) => r.passed);
    if (allPassed) {
      setIsComplete(true);
      onComplete(challenge.id, elapsedTime);
      setShowExplainer(true);
    }
  };

  const shareAchievement = async () => {
    const text = `🛡️ Just defended against "${challenge.title}" on Supply Chain Sentinel! Can you beat my time? ${elapsedTime}s`;
    
    if (navigator.share) {
      await navigator.share({
        title: "Supply Chain Sentinel Achievement",
        text,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert("Achievement copied to clipboard!");
    }
  };

  if (isLocked) {
    return (
      <div className="gradient-border">
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
            <Play className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-2xl font-bold mb-2">🔒 Premium Challenge</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Unlock all {challenge.title} and future challenge packs with premium access
          </p>
          <button
            onClick={onUnlock}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition"
          >
            Unlock Premium ($19)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Challenge Header */}
      <div className="gradient-border">
        <div>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{challenge.title}</h2>
                <span
                  className={`badge text-xs ${
                    challenge.difficulty === "easy"
                      ? "bg-success/20 text-success"
                      : challenge.difficulty === "medium"
                      ? "bg-warning/20 text-warning"
                      : "bg-danger/20 text-danger"
                  }`}
                >
                  {challenge.difficulty}
                </span>
              </div>
              <p className="text-gray-400">{challenge.description}</p>
            </div>
            <div className="flex items-center gap-2 badge bg-gray-800">
              <Clock className="w-4 h-4" />
              {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, "0")}
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Scenario
            </h3>
            <p className="text-sm text-gray-300">{challenge.scenario}</p>
          </div>
        </div>
      </div>

      {/* Code Editor */}
      <div className="gradient-border">
        <div>
          <Sandpack
            template="node"
            theme="dark"
            files={challenge.files}
            options={{
              showNavigator: true,
              showTabs: true,
              showLineNumbers: true,
              editorHeight: 500,
            }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={handleRunTests}
          className="flex-1 px-6 py-3 bg-primary rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          Run Security Tests
        </button>
        {isComplete && (
          <button
            onClick={shareAchievement}
            className="px-6 py-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition flex items-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
        )}
      </div>

      {/* Test Results */}
      <AnimatePresence>
        {testResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="gradient-border"
          >
            <div>
              <h3 className="text-xl font-bold mb-4">Test Results</h3>
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg flex items-center gap-3 ${
                      result.passed ? "bg-success/20" : "bg-danger/20"
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-danger flex-shrink-0" />
                    )}
                    <span className="text-sm">{result.test}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Explainer (shown after completion) */}
      <AnimatePresence>
        {showExplainer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="gradient-border"
          >
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-success" />
                Challenge Complete! How This Attack Works
              </h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 whitespace-pre-line">{challenge.explainer}</p>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
                <h4 className="font-semibold mb-2">🛡️ Real-World Defense</h4>
                <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                  <li>Enable dependency lock files (package-lock.json, poetry.lock)</li>
                  <li>Use tools like Socket.dev or Snyk for runtime monitoring</li>
                  <li>Review package install scripts before running npm install</li>
                  <li>Pin exact versions in production</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
