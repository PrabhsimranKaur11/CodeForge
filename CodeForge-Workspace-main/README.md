# CodeForge

> **Where great engineers get forged.**  
> Learn it. See it. Solve it.

CodeForge is a modern LeetCode-style algorithmic problem solving platform featuring an interactive **Visual Learning Lab** that animates data structures, algorithms, and low-level computer state (memory addresses, pointer links, call stack, and heap layout) step by step.

---

## Key Features

1. **Curated Problem Library**:
   - Comprehensive problem catalog categorized by difficulty (Easy, Medium, Hard), topic tags, acceptance rates, and bookmarking.
   - Interactive Split-View IDE powered by Monaco Editor supporting JavaScript, Python, Java, and C++.
   - Real code execution with sample & custom test runner.

2. **Visual Learning Lab (CodeForge Lab)**:
   - Pure generator frame-based animation player.
   - Pseudocode synchronization with active line highlight, live variable watches, and recursion stack frames.
   - "Inside the Computer" memory view: contiguous array cells with memory addresses, pointer references, stack vs. heap tracking.
   - Interactive controls: step forward/back, play/pause, scrub slider, speed control, custom user input.
   - Covers Arrays, Linked Lists, Stacks & Queues, Binary Search, Sorting (Bubble, Selection, Insertion, Merge, Quick), BST, BFS/DFS, Dijkstra, Dynamic Programming, and Recursion.

3. **Real Code Execution**:
   - Provider interface supporting **Judge0** remote sandbox execution.
   - Resilient in-browser Web Worker dev sandbox with execution timeouts.
   - Standardized verdicts: Accepted, Wrong Answer, Runtime Error, Compilation Error, Time Limit Exceeded.

4. **Community & Contests**:
   - Live, upcoming, and past virtual coding contests with countdown timers and dynamic leaderboards.
   - Discussion forums categorized by problems, interview questions, and algorithm study tips.
   - Developer profiles with solved problem metrics, 12-month activity heatmap, and skill badges.
   - Curated Study Plans and dedicated Interview Preparation paths.

---

## Project Structure

```
├── CodeForge-backend/      # Express REST API, MongoDB models, Auth, Seed script
│   ├── config/             # DB & environment configuration
│   ├── controllers/        # Auth, users, problems, submissions, contests
│   ├── middleware/         # JWT cookie auth verification
│   ├── models/             # Mongoose schemas (User, Problem, Submission, Contest, etc.)
│   └── routes/             # REST route endpoints
└── CodeForge-Workspace/    # React 19 + Vite frontend
    ├── src/
    │   ├── components/     # UI primitives & CodeForge shell navbar
    │   ├── context/        # ThemeContext (dark/light theme, auth session)
    │   ├── features/       # Feature modules (problems, visualizer, contests, etc.)
    │   ├── pages/          # Landing, Login, Signup, Dashboard, ProblemDetail, Visualizer
    │   ├── services/       # ExecutionService (Judge0 / Worker), API client
    │   └── utils/          # Helpers & formatters
```

---

## Environment Setup

### Backend (`CodeForge-backend/`)
Create `.env` inside `CodeForge-backend/`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/codeforge
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
COOKIE_EXPIRES_IN=7

# Judge0 Execution Sandbox (optional for remote judging)
JUDGE0_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_KEY=your_rapidapi_or_judge0_key
```

### Frontend (`CodeForge-Workspace/`)
Vite automatically proxies `/api` requests to `http://localhost:5000`.

---

## Getting Started

### 1. Backend
```bash
cd CodeForge-backend
npm install
npm run seed       # Seed initial problems, study plans, and contests
npm run dev        # Starts backend on http://localhost:5000
```

### 2. Frontend
```bash
cd CodeForge-Workspace
npm install
npm run dev        # Starts Vite dev server on http://localhost:5173
```
