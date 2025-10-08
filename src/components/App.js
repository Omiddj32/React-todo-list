import { useEffect, useState } from "react";
import TaskList from "./TaskList";
import NewTaskForm from "./NewTaskForm";

function App() {
  const [displayTaskForm, setDisplayTaskForm] = useState(false);
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleDeleteTask(id) {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  }

  function handleAddTask(task) {
    setTasks([...tasks, task]);
    setDisplayTaskForm(false);
  }

  return (
    <>
      {!displayTaskForm ? (
        <TaskList
          onDisplayTaskForm={setDisplayTaskForm}
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
        />
      ) : (
        <NewTaskForm
          onDisplayTaskForm={setDisplayTaskForm}
          onAddTask={handleAddTask}
        />
      )}
    </>
  );
}

export default App;
