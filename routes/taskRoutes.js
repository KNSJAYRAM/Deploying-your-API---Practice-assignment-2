const express = require("express");
const fs = require("fs-extra");
const path = require("path");

const router = express.Router();
const filePath = path.join(__dirname, "../data/tasks.json");


const readTasks = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch (error) {
    return [];
  }
};


const writeTasks = async (tasks) => {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
};


router.post("/", async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    
    if (!title || !priority) {
      return res.status(400).json({ error: "Title and priority are required" });
    }

    const allowedPriorities = ["low", "medium", "high", "urgent"];
    if (!allowedPriorities.includes(priority.toLowerCase())) {
      return res.status(400).json({ error: "Invalid priority value" });
    }

    
    const newTask = {
      taskId: "TASK-" + Date.now(),
      title,
      description: description || "",
      priority: priority.toLowerCase(),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    const tasks = await readTasks();
    tasks.push(newTask);
    await writeTasks(tasks);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: "Failed to create task" });
  }
});


router.get("/", async (req, res) => {
  try {
    const tasks = await readTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

module.exports = router;
