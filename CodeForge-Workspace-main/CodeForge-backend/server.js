import "./config/loadEnv.js";
import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
// Route imports
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import passwordResetRoutes from "./routes/passwordReset.js";

// CodeForge Core Platform Route imports
import problemRoutes from "./routes/problem.routes.js";
import submissionRoutes from "./routes/submission.routes.js";
import contestRoutes from "./routes/contest.routes.js";
import discussionRoutes from "./routes/discussion.routes.js";
import studyPlanRoutes from "./routes/studyPlan.routes.js";
import codeRoutes from "./routes/code.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();
const server = http.createServer(app);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEBUG_LOG = path.join(__dirname, "..", "debug-c75bf6.log");

// ─── Middleware ───

app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ extended: true, limit: "100mb" }));
app.use(cookieParser());

app.use(
  cors({
    origin: (process.env.FRONTEND_URL || "http://localhost:5173").split(",").map(u => {
      let url = u.trim();
      if (url && !url.startsWith("http")) return `https://${url}`;
      return url;
    }),
    credentials: true,
  })
);

// ─── Debug session log (NDJSON) ───
app.post("/api/_debug/log", express.json({ limit: "64kb" }), (req, res) => {
  try {
    fs.appendFileSync(DEBUG_LOG, `${JSON.stringify(req.body)}\n`);
  } catch (err) {
    console.error("debug log write failed:", err.message);
  }
  res.sendStatus(204);
});

// ─── API Routes ───

app.get("/", (req, res) => {
  res.json({ message: "CodeForge API is running 🚀" });
});

// Ensure MongoDB connection is established on serverless cold starts before /api routes
app.use("/api", async (req, res, next) => {
  await connectDB();
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/auth", passwordResetRoutes);  // ← ADD THIS
app.use("/api/users", userRoutes);

// ─── CodeForge Core Platform APIs ───
app.use("/api/problems", problemRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/contests", contestRoutes);
app.use("/api/discussions", discussionRoutes);
app.use("/api/study-plans", studyPlanRoutes);
app.use("/api/code", codeRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/payments", paymentRoutes);

// Centralized error handling middleware
app.use(errorHandler);

app.use("/api/uploads", (req, res, next) => {
  if (req.query.download === "1") {
    const base = path.basename(req.path);
    res.setHeader("Content-Disposition", `attachment; filename="${base}"`);
  }
  next();
}, express.static(path.join(__dirname, "uploads")));

// Serve frontend static files in production / build fallback
const frontendDistPath = path.join(__dirname, "../CodeForge-Workspace/dist");
app.use(express.static(frontendDistPath));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }
  const indexFile = path.join(frontendDistPath, "index.html");
  if (fs.existsSync(indexFile)) {
    res.sendFile(indexFile);
  } else {
    res.status(404).send("Not Found");
  }
});

// ─── Start server ───

const PORT = Number(process.env.PORT) || 5000;

const shutdown = (signal) => {
  console.log(`${signal} received — closing server…`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

if (process.env.VERCEL) {
  connectDB().catch((err) => console.error("MongoDB cold-start connect error:", err.message));
} else if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use.`,
          "Stop the other process (Windows):",
          `netstat -ano | findstr :${PORT}`,
          "then: taskkill /PID <pid> /F",
          "Or set PORT in .env to a different port."
        );
        process.exit(1);
      }
      throw err;
    });

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`);
    });
  });
}

export { app, server };
export default app;
