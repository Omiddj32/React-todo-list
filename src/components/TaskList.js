import TaskItem from "./TaskItem";

function TaskList({ onDeleteTask, onDisplayTaskForm, tasks }) {
  return (
    <div className="taskInfo">
      <nav className="navbar">
        <h1>My Tasks</h1>
      </nav>
      <div className="tasks">
        {tasks.length <= 0 ? (
          <p className="noTasks">You have no tasks</p>
        ) : (
          <>
            {tasks.map((task) => (
              <TaskItem task={task} key={task.id} onDeleteTask={onDeleteTask} />
            ))}
          </>
        )}
      </div>
      <button
        className="addTaskBtn btn"
        onClick={() => onDisplayTaskForm(true)}
      >
        New Task
      </button>
    </div>
  );
}

export default TaskList;
