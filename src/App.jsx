import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, toggleTask, removeTask } from "./store";
import "./App.css"; // <-- Import regular CSS here

export default function App() {
  const [input, setInput] = useState("");
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTask(input.trim()));
      setInput("");
    }
  };

  return (
    <main className="container">
      <header className="header">
        <h1 className="title">Task Manager</h1>
        <p className="subtitle">Manage your tasks efficiently</p>
      </header>

      <section className="inputSection">
        <input
          className="input"
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          aria-label="New task input"
        />
        <button className="addButton" onClick={handleAdd} aria-label="Add task">
          Add Task
        </button>
      </section>

      <section className="taskListSection">
        {tasks.length === 0 ? (
          <p className="noTasks">
            No tasks available. Add your first task above.
          </p>
        ) : (
          <ul className="taskList" role="list">
            {tasks.map((task) => (
              <li key={task.id} className="taskItem">
                <label className="taskLabel">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(toggleTask(task.id))}
                    className="checkbox"
                  />
                  <span className={task.completed ? "completedTask" : ""}>
                    {task.text}
                  </span>
                </label>
                <button
                  className="deleteButton"
                  onClick={() => dispatch(removeTask(task.id))}
                  aria-label={`Delete task: ${task.text}`}
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
