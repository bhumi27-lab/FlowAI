# ⚡ FlowAI — AI That Works For You

> **Zero Prompts. Maximum Results.**


![FlowAI Banner](https://img.shields.io/badge/FlowAI-Zero%20Prompt%20AI-blue?style=for-the-badge&logo=lightning)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react)
![Claude AI](https://img.shields.io/badge/Powered%20by-Claude%20AI-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 🧠 The Problem

Most people open an AI tool, stare at a blank text box,
type something vague, get a bad result, and give up.

They don't blame themselves — they blame AI.

But the real problem is this:
**Prompting is hard. And it excludes millions of people.**

Studies show that over 70% of AI tool users never get
the result they actually wanted — simply because they
didn't know how to ask for it correctly.

---

## 💡 The Solution — FlowAI

**FlowAI is a Zero-Prompt AI Content Studio.**

Instead of asking users to write prompts, FlowAI guides
them through simple clicks, dropdowns, sliders, and
selections — and handles all the AI complexity behind
the scenes.

You never write a single prompt.
You just click, select, and get results.

The experience feels as natural as using Google Search
or scrolling through an app — but the output is
powerful, professional, and personalized.

---

## ✨ Core Features

### ✍️ Flow 1 — Content Generator
Generate professional content without typing a single prompt.

**How it works:**
- Select content type: LinkedIn Post / Blog Article /
  Cold Email / Twitter Thread
- Choose your tone: Professional / Casual / Witty /
  Inspirational
- Pick your target audience: Students / Founders /
  Developers / Corporate
- Enter your topic in one word or phrase
- Adjust length with a simple slider
- Hit Generate — FlowAI does the rest

**Output:** Ready-to-use, copy-paste content in seconds.

---

### 📄 Flow 2 — Resume & Cover Letter Builder
Upload your resume once. Get everything you need for
your dream job application.

**How it works:**
- Drag and drop your resume (PDF / DOCX / TXT)
- Select your target job role from a dropdown
- Choose company type: Startup / MNC / Remote
- Select your experience level
- Hit Generate — FlowAI analyzes your resume and
  creates tailored materials

**Output:**
- Personalized Cover Letter
- Optimized LinkedIn Summary
- 5 Interview Questions with suggested answers

---

### 🎯 Flow 3 — Career Pivot Advisor
Not sure what to do next in your career? FlowAI
maps out your entire career transition roadmap.

**How it works:**
- Select your current role and years of experience
- Pick your interests using multi-select chips
- Set how many hours per week you can dedicate
- Choose your primary goal (Salary / Passion /
  Remote / Balance)
- Hit Generate — FlowAI builds your complete roadmap

**Output:**
- 3 personalized career paths with salary ranges
- Required skills for each path
- Month-by-month learning roadmap
- First steps to take this week

---

### 🧠 AI Insights Panel (Token Optimization)
After every generation, FlowAI shows you exactly
how it optimized your AI usage behind the scenes.

**Metrics shown:**
- ✅ Tokens Optimized: Original → Compressed (X% saved)
- 💰 Estimated Cost: $0.00XX per generation
- ⚡ Efficiency Score: XX/100
- 🚀 Generation Speed: X.Xs

This is FlowAI's implementation of intelligent prompt
compression — making AI cheaper, faster, and smarter
without the user doing anything.

---

## 🏆 Why FlowAI Stands Out

| Feature | Traditional AI Tools | FlowAI |
|---|---|---|
| Requires prompting | ✅ Yes | ❌ Never |
| Works for non-technical users | ❌ No | ✅ Always |
| Token optimization | ❌ No | ✅ Built-in |
| Multiple use cases | ❌ One tool | ✅ 3 complete flows |
| Cost transparency | ❌ Hidden | ✅ Shown always |
| Professional output | ⚠️ Sometimes | ✅ Every time |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| AI Engine | Claude AI (claude-sonnet-4-20250514) |
| Deployment | Google Cloud Run |
| Version Control | GitHub |

---

## 📁 Project Structure

FlowAI/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ContentGenerator.jsx
│   │   ├── ResumeBuilder.jsx
│   │   ├── CareerAdvisor.jsx
│   │   └── AIInsightsPanel.jsx
│   ├── utils/
│   │   ├── claudeAPI.js
│   │   └── tokenOptimizer.js
│   ├── App.jsx
│   └── main.jsx
├── public/
├── .env.example
├── Dockerfile
├── package.json
└── README.md

---

## 🔧 Local Setup & Installation

### Prerequisites
- Node.js v18 or above
- npm or yarn
- Claude API Key (get it from console.anthropic.com)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/FlowAI.git
cd FlowAI
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Configure Environment Variables
```bash
cp .env.example .env
```
Open `.env` and add your Claude API key:
VITE_CLAUDE_API_KEY=your_claude_api_key_here


### Step 4 — Run Locally
```bash
npm run dev
```
Open your browser at: `http://localhost:5173`

---

## 🚀 Deployment (Google Cloud Run)

### Step 1 — Build the project
```bash
npm run build
```

### Step 2 — Build Docker image
```bash
docker build -t flowai .
```

### Step 3 — Deploy to Cloud Run
```bash
gcloud run deploy flowai \
  --image flowai \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Step 4 — Add your deployment URL
Update the Live Demo link in this README with your
Cloud Run URL.

---

## 🌐 Live Demo

👉 [Try FlowAI Live](#) ← Will be updated after deployment

---

## 📸 Screenshots

> Screenshots will be added after deployment

---


---

## 📄 License

This project is licensed under the MIT License.

---

