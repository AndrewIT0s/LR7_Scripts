import { useState } from "react";

import TodoModal from "./components/TodoModal";
import TodoTable from "./components/TodoTable";
import Filter from "./components/Filter";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Выполнить ЛР7",
      description: "Лабораторная работа по программированию",
      status: "Активная задача",
      deadline: "18.02.2025"
    },
    {
      id: 2,
      title: "Сдать курсы по БД",
      description: "Завершить все задания по базам данных",
      status: "Задача выполнена",
      deadline: "27.02.2026"
    },
    {
      id: 3,
      title: "Найти работу",
      description: "Поиск вакансий, подготовка резюме",
      status: "Задача выполнена",
      deadline: "27.02.2026"
    }
  ]);

  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <>
      {/* Хедер с фильтрами */}
      <div className="filters-header">
        <Filter filter={filter} setFilter={setFilter} />
      </div>

      {/* Основной контент */}
      <div className="container">
        <TodoTable 
          tasks={tasks} 
          setTasks={setTasks} 
          filter={filter} 
          onDelete={handleDelete}
        />

        <button className="add-btn" onClick={() => setShowModal(true)}>
          Добавить задачу
        </button>

        {showModal && (
          <TodoModal
            tasks={tasks}
            setTasks={setTasks}
            closeModal={() => setShowModal(false)}
          />
        )}
      </div>
    </>
  );
}

export default App;
