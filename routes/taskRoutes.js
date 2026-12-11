
const express = require("express");
const router = express.Router();

const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskControllers");

const authenticateUser = require("../middleware/authMiddleware");

router.get("/", getAllTasks);
router.get("/:id", getTaskById);

router.post("/", authenticateUser, createTask);
router.put("/:id", authenticateUser, updateTask);
router.delete("/:id", authenticateUser, deleteTask);

module.exports = router;
