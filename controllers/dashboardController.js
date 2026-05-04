const Task = require("../models/Task");

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    // Total tasks
    const totalTasks = await Task.countDocuments({
      assignedTo: userId
    });

    // Completed tasks
    const completedTasks = await Task.countDocuments({
      assignedTo: userId,
      status: "done"
    });

    // Pending tasks
    const pendingTasks = await Task.countDocuments({
      assignedTo: userId,
      status: { $ne: "done" }
    });

    // Overdue tasks
    const overdueTasks = await Task.countDocuments({
      assignedTo: userId,
      status: { $ne: "done" },
      dueDate: { $lt: new Date() }
    });

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};