# Supply Chain Sentinel

**Interactive CTF-style security training game. Learn to defend against real-world supply chain attacks.**

## What is this?

Supply Chain Sentinel is a hands-on learning platform where you defend a fictional company against authentic supply chain attack vectors. Through 12 progressive challenges covering typosquatting, malicious updates, subdependency poisoning, and protestware, you'll develop practical security intuition. Each challenge includes safe, sandboxed code execution and educational explainers to understand the attack mechanics.

## Features

- **12 Progressive Challenges** – Scenario-based levels covering typosquatting, malicious package updates, subdependency poisoning, install scripts, and protestware
- **Safe Sandbox Execution** – Run and test code securely in-browser using Sandpack; no actual malicious code executed
- **Real Package Data** – Authentic npm and PyPI package metadata for realistic threat scenarios
- **GitHub Leaderboard** – Compete globally and track your progress
- **Shareable Badges** – Export achievement badges to prove your security knowledge
- **Detailed Explanations** – After each level, learn how the attack works and mitigation strategies
- **Security Audit Reports** – Generate exportable reports of your defense performance

## Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/supply-chain-sentinel.git
cd supply-chain-sentinel

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Setup

Configure `.env.local` with:
```
NEXT_PUBLIC_GITHUB_TOKEN=your_github_token
NEXT_PUBLIC_LEADERBOARD_REPO=your_username/leaderboard
```

## Usage

1. **Start a Challenge** – Select a challenge from the dashboard
2. **Analyze the Attack** – Review the malicious package or dependency scenario
3. **Write Defense Logic** – Use the in-browser editor to identify or block the threat
4. **Test Your Solution** – Execute safely in the sandbox environment
5. **Learn** – Read the detailed explanation of the attack vector and best practices
6. **Compete** – Submit your score to the global leaderboard

### Example Challenge Flow

```
Challenge: "Typosquatting Detector"
→ Task: Identify if 'lodash-core' is legitimate
→ Sandbox: Safely inspect package metadata
→ Solution: Implement package verification logic
→ Explanation: Learn why typosquatting works and detection patterns
→ Badge: Unlock "Typosquatting Spotter" achievement
```

## Tech Stack

- **Frontend**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS + PostCSS
- **Sandbox Runtime**: Sandpack (in-browser code execution)
- **Leaderboards**: GitHub-based persistence
- **Deployment**: Vercel-ready

## License

MIT

---

**Get started**: [Deploy to Vercel](https://vercel.com/new) or run locally with `npm run dev`