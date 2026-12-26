import { useState } from "react";
import "./App.css";

function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState("");
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        const formData = new URLSearchParams();
        formData.append("username", email);
        formData.append("password", password);

        const response = await fetch("http://localhost:8000/login", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            setToken(data.access_token);
        } else {
            alert("Login failed");
        }
    }

    // NEW: Logout function
    function handleLogout() {
        setToken("");
        setTasks([]);
        setTitle("");
        setEditingId(null);
        setEditTitle("");
        setPassword("");
    }

    async function fetchTasks() {
        const response = await fetch("http://localhost:8000/tasks", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            setTasks(data);
        } else {
            alert("Could not load tasks");
        }
    }

    async function handleCreateTask(e) {
        e.preventDefault();

        const response = await fetch("http://localhost:8000/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ title: title })
        });

        if (response.ok) {
            setTitle("");
            await fetchTasks();
        } else {
            alert("Could not create task");
        }
    }

    async function handleDeleteTask(taskId) {
        const response = await fetch(
            `http://localhost:8000/tasks/${taskId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.ok) {
            await fetchTasks();
        } else {
            alert("Could not delete task");
        }
    }

    async function handleToggleTask(taskId, completed) {
        const response = await fetch(
            `http://localhost:8000/tasks/${taskId}/complete`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ completed: !completed })
            }
        );

        if (response.ok) {
            await fetchTasks();
        } else {
            alert("Could not update task");
        }
    }

    async function handleUpdateTitle(taskId) {
        const response = await fetch(
            `http://localhost:8000/tasks/${taskId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ title: editTitle })
            }
        );

        if (response.ok) {
            setEditingId(null);
            setEditTitle("");
            await fetchTasks();
        } else {
            alert("Could not update title");
        }
    }

    return (
        <div>
            <h1>My Task Manager</h1>

            {!token ? (
                <form onSubmit={handleLogin}>
                    <h2>Login</h2>

                    <input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>
            ) : (
                <div>
                    <h2>My Tasks</h2>

                    {/* NEW: Logout button */}
                    <button onClick={handleLogout}>
                        Logout
                    </button>

                    <form onSubmit={handleCreateTask}>
                        <input
                            type="text"
                            placeholder="Enter task title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <button type="submit">Add Task</button>
                    </form>

                    <button onClick={fetchTasks}>Load Tasks</button>

                    <ul>
                        {tasks.map((task) => (
                            <li key={task.id}>
                                {editingId === task.id ? (
                                    <>
                                        <input
                                            type="text"
                                            value={editTitle}
                                            onChange={(e) =>
                                                setEditTitle(e.target.value)
                                            }
                                        />

                                        <button
                                            onClick={() =>
                                                handleUpdateTitle(task.id)
                                            }
                                        >
                                            Save
                                        </button>

                                        <button
                                            onClick={() => {
                                                setEditingId(null);
                                                setEditTitle("");
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        {task.title}{" "}
                                        <span>
                                            {task.completed
                                                ? "(Completed)"
                                                : "(Pending)"}
                                        </span>{" "}

                                        <button
                                            onClick={() => {
                                                setEditingId(task.id);
                                                setEditTitle(task.title);
                                            }}
                                        >
                                            Edit
                                        </button>{" "}

                                        <button
                                            onClick={() =>
                                                handleToggleTask(
                                                    task.id,
                                                    task.completed
                                                )
                                            }
                                        >
                                            {task.completed
                                                ? "Undo"
                                                : "Complete"}
                                        </button>{" "}

                                        <button
                                            onClick={() =>
                                                handleDeleteTask(task.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default App;