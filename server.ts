import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("vit_app.db");
const JWT_SECRET = process.env.JWT_SECRET || "vit_secret_key_2026";

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    is_hosteller INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    description TEXT,
    deadline DATETIME,
    category TEXT,
    priority TEXT,
    subject TEXT,
    task_type TEXT,
    is_completed INTEGER DEFAULT 0,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS academic_schedule (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    subject TEXT,
    type TEXT, -- IA1, IA2, FAT
    date DATETIME,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS clubs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS club_subscriptions (
    user_id INTEGER,
    club_id INTEGER,
    PRIMARY KEY(user_id, club_id)
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    club_id INTEGER,
    title TEXT,
    date DATETIME,
    location TEXT,
    FOREIGN KEY(club_id) REFERENCES clubs(id)
  );
`);

// Migration: Add columns to tasks table if they don't exist
try { db.exec("ALTER TABLE tasks ADD COLUMN subject TEXT;"); } catch (e) {}
try { db.exec("ALTER TABLE tasks ADD COLUMN task_type TEXT;"); } catch (e) {}
try { db.exec("ALTER TABLE tasks ADD COLUMN is_completed INTEGER DEFAULT 0;"); } catch (e) {}

async function startServer() {
  const app = express();
  app.use(express.json());

  // --- Auth Routes ---
  app.post("/api/auth/register", (req, res) => {
    const { email, password, name, isHosteller } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);
    try {
      const stmt = db.prepare("INSERT INTO users (email, password, name, is_hosteller) VALUES (?, ?, ?, ?)");
      const result = stmt.run(email, hashedPassword, name, isHosteller ? 1 : 0);
      const token = jwt.sign({ id: result.lastInsertRowid }, JWT_SECRET);
      res.json({ token, user: { id: result.lastInsertRowid, email, name, isHosteller } });
    } catch (err) {
      res.status(400).json({ error: "User already exists" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (user && bcrypt.compareSync(password, user.password)) {
      const token = jwt.sign({ id: user.id }, JWT_SECRET);
      res.json({ token, user: { id: user.id, email: user.email, name: user.name, isHosteller: !!user.is_hosteller } });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  // Middleware to verify JWT
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.userId = (decoded as any).id;
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // --- Task Routes ---
  app.get("/api/tasks", authenticate, (req: any, res) => {
    const tasks = db.prepare("SELECT * FROM tasks WHERE user_id = ? ORDER BY deadline ASC").all(req.userId);
    res.json(tasks);
  });

  app.post("/api/tasks", authenticate, (req: any, res) => {
    const { title, description, deadline, category, priority, subject, taskType } = req.body;
    const stmt = db.prepare("INSERT INTO tasks (user_id, title, description, deadline, category, priority, subject, task_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    const result = stmt.run(req.userId, title, description, deadline, category, priority, subject, taskType);
    res.json({ id: result.lastInsertRowid, ...req.body, is_completed: 0 });
  });

  app.patch("/api/tasks/:id", authenticate, (req: any, res) => {
    const { id } = req.params;
    const { title, description, deadline, category, priority, subject, taskType, isCompleted } = req.body;
    
    // Build update statement dynamically
    const fields = [];
    const values = [];
    if (title !== undefined) { fields.push("title = ?"); values.push(title); }
    if (description !== undefined) { fields.push("description = ?"); values.push(description); }
    if (deadline !== undefined) { fields.push("deadline = ?"); values.push(deadline); }
    if (category !== undefined) { fields.push("category = ?"); values.push(category); }
    if (priority !== undefined) { fields.push("priority = ?"); values.push(priority); }
    if (subject !== undefined) { fields.push("subject = ?"); values.push(subject); }
    if (taskType !== undefined) { fields.push("task_type = ?"); values.push(taskType); }
    if (isCompleted !== undefined) { fields.push("is_completed = ?"); values.push(isCompleted ? 1 : 0); }

    if (fields.length === 0) return res.status(400).json({ error: "No fields to update" });

    values.push(id, req.userId);
    const sql = `UPDATE tasks SET ${fields.join(", ")} WHERE id = ? AND user_id = ?`;
    const stmt = db.prepare(sql);
    const result = stmt.run(...values);
    
    if (result.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Task not found or unauthorized" });
    }
  });

  app.delete("/api/tasks/:id", authenticate, (req: any, res) => {
    const { id } = req.params;
    const stmt = db.prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?");
    const result = stmt.run(id, req.userId);
    if (result.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Task not found or unauthorized" });
    }
  });

  // --- Academic Routes ---
  app.get("/api/academics", authenticate, (req: any, res) => {
    const schedule = db.prepare("SELECT * FROM academic_schedule WHERE user_id = ?").all(req.userId);
    res.json(schedule);
  });

  // --- Hostel Routes ---
  app.get("/api/hostel/mess", authenticate, (req: any, res) => {
    // Mock mess menu
    res.json([
      { day: "Monday", breakfast: "Idli, Sambar", lunch: "Rice, Dal, Veg", dinner: "Roti, Paneer" },
      { day: "Tuesday", breakfast: "Poha", lunch: "Rice, Rajma", dinner: "Roti, Mix Veg" },
      // ... more days
    ]);
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
