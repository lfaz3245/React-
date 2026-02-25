import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import ConfirmModal from "./ConfirmModal";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [category, setCategory] = useState("Pessoal");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Carregar dados do localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  // Salvar tarefas no localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Salvar tema no localStorage
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false, category, deadline }]);
    setTask("");
    setDeadline("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const confirmDelete = (index) => {
    setTaskToDelete(index);
    setShowModal(true);
  };

  const deleteTask = () => {
    setTasks(tasks.filter((_, i) => i !== taskToDelete));
    setShowModal(false);
    setTaskToDelete(null);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Filtragem de tarefas
  const filteredTasks = tasks.filter((t) => {
    if (filter === "done") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  // Contadores
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  // Verificação de atraso
  const isOverdue = (deadline) => {
    if (!deadline) return false;
    const today = new Date().toISOString().split("T")[0];
    return deadline < today;
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Header toggleTheme={toggleTheme} darkMode={darkMode} />

      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Digite uma tarefa..."
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Pessoal">Pessoal</option>
          <option value="Trabalho">Trabalho</option>
          <option value="Estudos">Estudos</option>
        </select>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button onClick={addTask}>➕</button>
      </div>

      {/* Filtros */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("done")}>Concluídas</button>
        <button onClick={() => setFilter("pending")}>Pendentes</button>
      </div>

      {/* Contador */}
      <div className="counter">
        <p>Total: {total} | ✅ {completed} | ⏳ {pending}</p>
      </div>

      {/* Lista de tarefas com animações */}
      <div className="task-list">
        <AnimatePresence>
          {filteredTasks.map((t, index) => (
            <motion.div
              key={index}
              className={`task-card ${t.completed ? "done" : ""} ${isOverdue(t.deadline) && !t.completed ? "overdue" : ""}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <span onClick={() => toggleTask(index)}>{t.text}</span>
              <span className={`tag ${t.category}`}>{t.category}</span>
              {t.deadline && <small className="deadline">📅 {t.deadline}</small>}
              <button className="delete-btn" onClick={() => confirmDelete(index)}>🗑️</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Footer />

      {showModal && (
        <ConfirmModal
          onConfirm={deleteTask}
          onCancel={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default App;