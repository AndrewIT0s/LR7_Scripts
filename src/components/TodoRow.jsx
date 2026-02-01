import { useState } from "react";

function TodoRow({ task, tasks, setTasks }) {
  const [editField, setEditField] = useState(null);
  const [value, setValue] = useState("");

  const saveValue = (field) => {
    if (!value && field !== "deadline") return;
    setTasks(tasks.map(t =>
      t.id === task.id ? { ...t, [field]: value } : t
    ));
    setEditField(null);
  };

  return (
    <>
      <td 
        onClick={() => { 
          if (task.status !== "Задача выполнена") {
            setEditField("description"); 
            setValue(task.description); 
          }
        }}
        style={{ cursor: task.status !== "Задача выполнена" ? "pointer" : "default" }}
      >
        {editField === "description" ? (
          <input
            autoFocus
            defaultValue={task.description}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => saveValue("description")}
            style={{ width: "100%" }}
          />
        ) : task.description}
      </td>

      <td 
        onClick={() => { 
          if (task.status !== "Задача выполнена") {
            setEditField("status"); 
            setValue(task.status); 
          }
        }}
        style={{ cursor: task.status !== "Задача выполнена" ? "pointer" : "default" }}
      >
        {editField === "status" ? (
          <select
            autoFocus
            defaultValue={task.status}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => saveValue("status")}
            style={{ width: "100%" }}
          >
            <option>Активная задача</option>
            <option>Задача выполнена</option>
            <option>Задача отменена</option>
          </select>
        ) : (
          <span className={
            task.status === "Активная задача" ? "status-active" :
            task.status === "Задача выполнена" ? "status-done" :
            "status-cancelled"
          }>
            {task.status}
          </span>
        )}
      </td>

      <td 
        onClick={() => { 
          if (task.status !== "Задача выполнена") {
            setEditField("deadline"); 
            setValue(task.deadline); 
          }
        }}
        style={{ cursor: task.status !== "Задача выполнена" ? "pointer" : "default" }}
      >
        {editField === "deadline" ? (
          <input
            autoFocus
            defaultValue={task.deadline}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => saveValue("deadline")}
            style={{ width: "100%" }}
          />
        ) : (
          <span className={task.status === "Активная задача" ? "deadline-active" : ""}>
            {task.deadline}
          </span>
        )}
      </td>
    </>
  );
}

export default TodoRow;