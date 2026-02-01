function Filter({ filter, setFilter }) {
  return (
    <div className="filters-header">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        Все задачи
      </button>
      <button
        className={filter === "active" ? "active" : ""}
        onClick={() => setFilter("active")}
      >
        Активные задачи
      </button>
      <button
        className={filter === "done" ? "active" : ""}
        onClick={() => setFilter("done")}
      >
        Выполненные задачи
      </button>
    </div>
  );
}

export default Filter;