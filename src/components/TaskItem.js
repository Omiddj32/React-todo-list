function TaskItem({ task, onDeleteTask }) {
  return (
    <div className="taskList">
      <h3 className="taskTitle">{task.title}</h3>
      {!task.summary ? (
        <p className="taskSummary">No summary for this task</p>
      ) : (
        <p className="taskSummary">{task.summary}</p>
      )}
      <img
        className="deleteIcon"
        src="./icons/delete_icon.svg"
        alt="deleteIcon"
        onClick={() => onDeleteTask(task.id)}
      />
    </div>
  );
}

export default TaskItem;
