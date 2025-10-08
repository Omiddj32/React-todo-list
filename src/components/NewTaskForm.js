import { useState } from "react";

function NewTaskForm({ onAddTask, onDisplayTaskForm }) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title) return;

    const newTask = {
      title,
      summary,
      id: Date.now(),
    };

    onAddTask(newTask);

    setTitle("");
    setSummary("");
  }

  return (
    <form className="newTaskForm" onSubmit={handleSubmit}>
      <h3>New Task</h3>
      <label htmlFor="Title">
        Title <span style={{ color: "red" }}>*</span>
      </label>
      <input
        id="Title"
        className="taskInput"
        placeholder="Task Title"
        minLength={1}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label htmlFor="Summary">Summary</label>
      <input
        id="Summary"
        className="taskInput"
        placeholder="Task Summary"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
      />
      <div className="formBtns">
        <button className="cancelBtn" onClick={() => onDisplayTaskForm(false)}>
          Cancel
        </button>
        <button className="createBtn btn">Create Task</button>
      </div>
    </form>
  );
}

export default NewTaskForm;
