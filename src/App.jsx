import { useState } from "react";
import { Plus, Check, Trash2, ClipboardList } from "lucide-react";
import "./index.css";
 
const PRIORITIES = [
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];
 
export default function TodoApp() {
  const [todos, setTodos] = useState([
  ]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");
 
  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([{ id: Date.now(), text, done: false, priority }, ...todos]);
    setInput("");
  };
 
  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
 
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));
 
  const visible = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });
 
  const doneCount = todos.filter((t) => t.done).length;
 
  const sortedVisible = [...visible].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });
 
  return (
    <div className="todo-page">
      <div className="todo-container">
        {/* Header */}
        <div className="todo-header">
          <div className="todo-header-left">
            <div className="todo-logo">
              <ClipboardList size={18} color="#fff" strokeWidth={2} />
            </div>
            <div>
              <h1 className="todo-title">Task Manager</h1>
              <p className="todo-subtitle">
                {doneCount} of {todos.length} completed
              </p>
            </div>
          </div>
        </div>
 
        {/* Stats */}
        <div className="todo-stats">
          {[
            { label: "Total", value: todos.length },
            { label: "Active", value: todos.length - doneCount },
            { label: "Completed", value: doneCount },
          ].map((s) => (
            <div key={s.label} className="todo-stat-card">
              <div className="todo-stat-value">{s.value}</div>
              <div className="todo-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
 
        {/* Input card */}
        <div className="todo-input-card">
          <div className="todo-input-row">
            <input
              className="todo-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="Add a new task..."
            />
            <button className="todo-add-btn" onClick={addTodo}>
              <Plus size={15} />
              Add
            </button>
          </div>
 
          <div className="todo-priority-row">
            {PRIORITIES.map((p) => (
              <button
                key={p.id}
                onClick={() => setPriority(p.id)}
                className={`todo-priority-btn ${
                  priority === p.id ? `active-${p.id}` : ""
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
 
        {/* Filter tabs */}
        <div className="todo-filter-tabs">
          {[
            { id: "all", label: "All" },
            { id: "active", label: "Active" },
            { id: "completed", label: "Completed" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`todo-filter-btn ${filter === f.id ? "active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>
 
        {/* List */}
        <div className="todo-list-card">
          {sortedVisible.length === 0 && (
            <div className="todo-empty">No tasks here.</div>
          )}
          {sortedVisible.map((t) => (
            <div key={t.id} className="todo-item">
              <button
                onClick={() => toggle(t.id)}
                className={`todo-checkbox ${t.done ? "done" : ""}`}
                aria-label="Toggle done"
              >
                {t.done && <Check size={12} color="#fff" strokeWidth={3} />}
              </button>
 
              <span className={`todo-text ${t.done ? "done" : ""}`}>
                {t.text}
              </span>
 
              <span className={`todo-badge ${t.priority}`}>
                {PRIORITIES.find((p) => p.id === t.priority)?.label}
              </span>
 
              <button
                onClick={() => remove(t.id)}
                className="todo-delete-btn"
                aria-label="Delete task"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 