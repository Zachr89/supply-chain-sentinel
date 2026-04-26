# supply-chain-sentinel

Master real-world supply chain attacks through interactive challenges. A CTF-style security training game that teaches defensive strategies against typosquatting, malicious updates, and dependency poisoning.

## What is this?

Supply Chain Sentinel is a hands-on security training platform that gamifies defense against real attack vectors targeting software dependencies. Players progress through 12 scenario-based challenges that mirror actual supply chain threats—from subtle typosquatting to sophisticated subdependency poisoning. Each challenge includes an explainer on how the attack works and why it matters, making it equally valuable for security beginners and seasoned developers.

## Features

- **12 Progressive Challenges** – Covering typosquatting, malicious package updates, install script exploits, subdependency poisoning, and protestware
- **Safe In-Browser Execution** – Sandpack sandbox environment eliminates security risks while demonstrating real attack patterns
- **GitHub-Powered Leaderboards** – Shareable scores and competitive rankings
- **Achievement Badges** – Verifiable badges for social sharing and professional portfolios
- **Educational Explainers** – "How this attack works" breakdowns after each challenge
- **Responsive Design** – Works seamlessly on desktop and mobile devices

## Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/supply-chain-sentinel.git
cd supply-chain-sentinel

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Add your GitHub API credentials and Leaderboard DB URL to .env.local

# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### Prerequisites

- Node.js 18+
- GitHub account (for leaderboard authentication)
- Optional: Supabase or similar database for leaderboard persistence

## Usage

### Playing a Challenge

1. Navigate to a challenge from the homepage
2. Read the scenario and attack description
3. Analyze the vulnerable code in the editor
4. Identify and fix the security flaw
5. Submit your solution to receive feedback
6. View the explainer to learn the underlying attack mechanism

### Example Challenge Flow

```
Challenge: "Catch the Typosquatter"
├─ Scenario: Your company uses 'lodash-es' but an attacker published 'lodash-es-pro'
├─ Task: Identify the malicious package and fix package.json
├─ Sandbox: Safe code execution shows the attack in action
└─ Explainer: Why typosquatting works and how to prevent it
```

### Leaderboard Integration

Scores automatically sync to the GitHub-powered leaderboard. Share your achievement badge:

```markdown
![I defended against supply chain attacks!](https://supply-chain-sentinel.dev/badge/level-12)
```

## Tech Stack

- **Frontend Framework** – Next.js 14+ with React
- **Styling** – Tailwind CSS + PostCSS
- **Code Sandbox** – Sandpack (safe in-browser JavaScript execution)
- **Language** – TypeScript
- **Leaderboards** – GitHub API + Supabase (optional)
- **Deployment** – Vercel-ready

## License

MIT