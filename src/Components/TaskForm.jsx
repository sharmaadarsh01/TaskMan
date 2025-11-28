import React, { useState } from 'react'

export default function TaskForm({ addTask }) {
  let [task, setTask] = useState("");
  let [priority, setPriority] = useState("Medium");
  let [catogery, setCatogery] = useState("General");

  const handlesubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    addTask({ text: task, priority, catogery, completed: false });

    setTask("");
    setPriority("Medium");
    setCatogery("General");
  };

  return (
    <form className="task-form" onSubmit={handlesubmit}>
      <div id="inp">
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <span>
          <button type="submit">Add Task</button>
        </span>
      </div>

      <div id="btns">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={catogery} onChange={(e) => setCatogery(e.target.value)}>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>
      </div>
    </form>
  );
}
