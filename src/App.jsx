import React, { useEffect, useState } from 'react'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'
import ProgressTracker from './Components/ProgressTracker'
import './Style.css'

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const deletTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearTask = () => {
    setTasks([]);
  };

  return (
    <div>
      <header>
        <h1>TaskBuddy</h1>
        <p><i>Your friendly Task Manager</i></p>

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={tasks}
          updateTask={updateTask}
          deletTask={deletTask}
        />

        <ProgressTracker tasks={tasks} />

        {tasks.length > 0 && (
          <button className="clear-btn" onClick={clearTask}>
            Clear All Tasks
          </button>
        )}
      </header>
    </div>
  );
}
