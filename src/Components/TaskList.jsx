import React from 'react'

export default function TaskList({ tasks, updateTask, deletTask }) {

  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed };
    updateTask(updatedTask, index);
  };

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <div>
            <span>{task.text}</span>
            <small>{task.priority} • {task.catogery}</small>
          </div>

          <div>
            <button onClick={() => toggleComplete(index)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => deletTask(index)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
