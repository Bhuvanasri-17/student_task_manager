
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    const taskData = { title, description, dueDate, status };

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        }
      );

      if (!response.ok) throw new Error("Unable to save task");

      setTitle("");
      setDescription("");
      setDueDate("");
      setStatus("Pending");
      setEditingId(null);
      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    setStatus(task.status);
    setEditingId(task._id);
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Unable to delete task");
      fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Student Task Manager</h1>
        <p>Organize your studies. Achieve your goals.</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editingId ? "Update Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button type="submit">
              {editingId ? "Update Task" : "Add Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setTitle("");
                  setDescription("");
                  setDueDate("");
                  setStatus("Pending");
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="tasks-section">
          <h2>My Tasks ({tasks.length})</h2>

          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-card" key={task._id}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <p>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "Not set"}</p>
                  <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                  </span>

                  <div className="actions">
                    <button onClick={() => editTask(task)}>Edit</button>
                    <button className="delete-btn" onClick={() => deleteTask(task._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
