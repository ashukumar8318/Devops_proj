const express = require("express");

const router = express.Router();

let tasks = [
    {
        id: 1,
        title: "Learn Docker",
        completed: false
    }
];

// GET all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasks);
});

// CREATE task
router.post("/", (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    const newTask = {
        id: Date.now(),
        title,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// UPDATE task
router.put("/:id", (req, res) => {
    const task = tasks.find(
        t => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.completed = req.body.completed;

    res.status(200).json(task);
});

// DELETE task
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const existingTask = tasks.find(t => t.id === id);

    if (!existingTask) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks = tasks.filter(t => t.id !== id);

    res.status(200).json({
        message: "Task deleted successfully"
    });
});

module.exports = router;