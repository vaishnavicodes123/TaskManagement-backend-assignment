const { tasks, getNextId } = require("../data/tasks");

const getAllTasks = (req, res) => {
    let page = req.query.page === undefined ? 1 : Number(req.query.page);
    let limit = req.query.limit === undefined ? 2 : Number(req.query.limit);

    if (
        !Number.isInteger(page) ||
        !Number.isInteger(limit) ||
        page < 1 ||
        limit < 1
    ) {
        return res.status(400).json({
            message: "Page and limit must be positive numbers"
        });
    }

    let filteredTasks = [...tasks];

    if (req.query.completed !== undefined) {
        if (
            req.query.completed !== "true" &&
            req.query.completed !== "false"
        ) {
            return res.status(400).json({
                message: "Completed must be true or false"
            });
        }

        filteredTasks = filteredTasks.filter(
            task => task.completed === (req.query.completed === "true")
        );
    }

    if (req.query.search) {
        const searchText = req.query.search.toLowerCase();

        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(searchText)
        );
    }


    const sortBy = req.query.sortBy || "id";
    const order = req.query.order || "asc";

    if (!["id", "title"].includes(sortBy) ||
        !["asc", "desc"].includes(order)) {
        return res.status(400).json({
            message: "Invalid sorting option"
        });
    }

    filteredTasks.sort((a, b) => {
        let valueA = a[sortBy];
        let valueB = b[sortBy];

        if (typeof valueA === "string") {
            valueA = valueA.toLowerCase();
            valueB = valueB.toLowerCase();
        }

        if (valueA < valueB) return order === "asc" ? -1 : 1;
        if (valueA > valueB) return order === "asc" ? 1 : -1;
        return 0;
    });

   
    const startIndex = (page - 1) * limit;
    const paginatedTasks = filteredTasks.slice(
        startIndex,
        startIndex + limit
    );

    res.status(200).json({
        message: "Tasks fetched successfully",
        currentPage: page,
        totalTasks: filteredTasks.length,
        totalPages: Math.ceil(filteredTasks.length / limit),
        tasks: paginatedTasks
    });
};


const getTaskById = (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find((item) => item.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json({
        message: "Task fetched successfully",
        task: task
    });
};


const createTask = (req, res) => {
    const { title, description } = req.body;

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim()
    ) {
        return res.status(400).json({
            message: "Title and description are required"
        });
    }

    const newTask = {
        id: getNextId(),
        userId: req.user.id,
        title: title.trim(),
        description: description.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
};


const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const { title, description, completed } = req.body;

    const task = tasks.find(item => item.id === id);

    if (!task || task.userId !== req.user.id) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        typeof completed !== "boolean"
    ) {
        return res.status(400).json({
            message: "Valid title, description and completed status are required"
        });
    }

    task.title = title.trim();
    task.description = description.trim();
    task.completed = completed;

    res.status(200).json({
        message: "Task updated successfully",
        task: task
    });
};


const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(
        item => item.id === id && item.userId === req.user.id
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedTask[0]
    });
};


module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
