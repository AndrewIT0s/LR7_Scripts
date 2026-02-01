import TodoRow from "./TodoRow";

function TodoTable({ tasks, setTasks, filter, onDelete }) {
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") {
      return task.status === "Активная задача";
    }
    if (filter === "done") {
      return task.status === "Задача выполнена" || task.status === "Задача отменена";
    }
    return true;
  });

  return (
    <div className="table-with-delete-container">
      <table>
  <thead>
    <tr>
      <th>Описание</th>
      <th>Статус</th>
      <th>Дедлайн</th>
      <th></th>
    </tr>
  </thead>
  <tbody>
    {filteredTasks.map(task => (
      <tr key={task.id}>
        <TodoRow
          task={task}
          tasks={tasks}
          setTasks={setTasks}
        />
        <td className="delete-cell">
          <button
            className="delete-btn-icon"
            onClick={() => onDelete(task.id)}
            title="Удалить"
          >
            🗑
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      
    
    </div>
  );
}

export default TodoTable;