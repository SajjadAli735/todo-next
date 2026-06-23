"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "todos_data";

// Toast notification utility
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);

  // Load todos when page loads
  useEffect(() => {
    fetchTodos();
  }, []);

  // Save todos to localStorage when they change
  useEffect(() => {
    if (!loading && todos.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos, loading]);

  // Fetch todos from API or localStorage
  async function fetchTodos() {
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      // Load from localStorage if API fails
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setTodos(JSON.parse(saved));
        } catch (parseError) {
          // Silent fail
        }
      }
    } finally {
      setLoading(false);
    }
  }

  // Add a new todo - POST /api/todos
  async function addTodo() {
    if (!inputText.trim()) {
      showToast("Please enter a task", "warning");
      return;
    }

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText.trim() }),
      });
      const newTodo = await res.json();
      setTodos([...todos, newTodo]);
      setInputText("");
      showToast("Task added successfully!", "success");
    } catch (error) {
      showToast("Failed to add task", "error");
    }
  }

  // Delete a todo - DELETE /api/todos
  async function deleteTodo(id) {
    setRemovingId(id);
    setTimeout(async () => {
      try {
        await fetch("/api/todos", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        setTodos(todos.filter((todo) => todo.id !== id));
        showToast("Task deleted", "success");
      } catch (error) {
        showToast("Failed to delete task", "error");
        setRemovingId(null);
      }
    }, 300);
  }

  // Start editing a todo
  function startEdit(todo) {
    setEditingId(todo.id);
    setInputText(todo.text);
  }

  // Save edited todo - PUT /api/todos
  async function saveEdit() {
    if (!inputText.trim()) {
      showToast("Task cannot be empty", "warning");
      return;
    }

    try {
      const res = await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          text: inputText.trim(),
          completed: todos.find((t) => t.id === editingId).completed,
        }),
      });
      const updatedTodo = await res.json();
      setTodos(todos.map((todo) => (todo.id === editingId ? updatedTodo : todo)));
      setEditingId(null);
      setInputText("");
      showToast("Task updated successfully!", "success");
    } catch (error) {
      showToast("Failed to update task", "error");
    }
  }

  // Cancel editing
  function cancelEdit() {
    setEditingId(null);
    setInputText("");
  }

  // Toggle todo completion status - PUT /api/todos
  async function toggleComplete(todo) {
    try {
      const res = await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: todo.id,
          text: todo.text,
          completed: !todo.completed,
        }),
      });
      const updatedTodo = await res.json();
      setTodos(todos.map((t) => (t.id === todo.id ? updatedTodo : t)));
    } catch (error) {
      showToast("Failed to update task", "error");
    }
  }

  // Handle keyboard shortcuts
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      editingId ? saveEdit() : addTodo();
    }
    if (editingId && e.key === "Escape") {
      cancelEdit();
    }
  }

  // Calculate progress
  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;
  const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="app-bg">
      <div className="app-card">
        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">✨ My Tasks</h1>
          <p className="app-subtitle">Stay organized, one task at a time</p>

          {/* Stats Section */}
          {totalTasks > 0 && (
            <div className="stats-section">
              <div className="stats-row">
                <div className="stat-chip">
                  <span className="stat-num">{totalTasks}</span>
                  <span className="stat-label">Total</span>
                </div>
                <div className="stat-chip chip-done">
                  <span className="stat-num">{completedTasks}</span>
                  <span className="stat-label">Done</span>
                </div>
                <div className="stat-chip chip-left">
                  <span className="stat-num">{totalTasks - completedTasks}</span>
                  <span className="stat-label">Pending</span>
                </div>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          )}
        </header>

        {/* Input Area */}
        <div className="input-area">
          <input
            type="text"
            className="main-input"
            placeholder={editingId ? "Update task..." : "Add new task..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="btn-group">
            {editingId ? (
              <>
                <button className="btn btn-update" onClick={saveEdit}>
                  💾 Save
                </button>
                <button className="btn btn-cancel" onClick={cancelEdit}>
                  ✕ Cancel
                </button>
              </>
            ) : (
              <button className="btn btn-add" onClick={addTodo}>
                ➕ Add Task
              </button>
            )}
          </div>
        </div>

        {/* Todo List */}
        {loading ? (
          <div className="loading">
            <div className="loading-spinner" />
            <span>Loading...</span>
          </div>
        ) : todos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p className="empty-title">No tasks yet!</p>
            <p className="empty-text">Let's create your first task and get things done</p>
          </div>
        ) : (
          <div className="todo-list">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${removingId === todo.id ? "removing" : ""}`}
              >
                <label className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo)}
                  />
                </label>

                <span className={`todo-text ${todo.completed ? "done" : ""}`}>{todo.text}</span>

                <div className="todo-actions">
                  <button className="action-btn edit-btn" onClick={() => startEdit(todo)}>
                    ✏️
                  </button>
                  <button className="action-btn delete-btn" onClick={() => deleteTodo(todo.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <footer className="app-footer">🚀 Powered by React | Auto-saved locally</footer>
      </div>
    </div>
  );
}
