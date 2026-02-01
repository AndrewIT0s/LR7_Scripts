import { useState } from "react";

function TodoModal({ tasks, setTasks, closeModal }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Активная задача");
  const [deadline, setDeadline] = useState("");

  const createTask = () => {
    if (!title || !deadline) {
      alert("Заполните все поля");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      description: title, 
      status: status,
      deadline: deadline
    };

    setTasks([...tasks, newTask]);
    closeModal();
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Добавить новую задачу</h2>
          <button className="close-btn" onClick={closeModal}>✕</button>
        </div>

        <div className="form-row">
          <label>Описание</label>
          <input
            placeholder="Введите описание"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-row">
          <label>Статус</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`status-select ${
              status === "Активная задача" ? "select-active" :
              status === "Задача выполнена" ? "select-done" :
              "select-cancelled"
            }`}
          >
            <option className="option-active">Активная задача</option>
            <option className="option-done">Задача выполнена</option>
            <option className="option-cancelled">Задача отменена</option>
          </select>
        </div>

        <div className="form-row">
          <label>Дедлайн</label>
          <input
            type="text"
            placeholder="Укажите дедлайн"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <div className="modal-footer">
          <button onClick={createTask}>Добавить задачу</button>
        </div>
      </div>
    </div>
  );
}

export default TodoModal;