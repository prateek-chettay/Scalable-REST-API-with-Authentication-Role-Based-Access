const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware"); // ✅ FIX 1
const Task = require("../models/Task");                 // ✅ FIX 2

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");

// all routes below require authentication
router.use(auth);

// normal user routes
router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

// admin route – see ALL tasks
router.get("/all", role("admin"), async (req, res) => {
  try {
    const tasks = await Task.find().populate("user", "email role");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

module.exports = router;
