import Card from "../common/Card";

function TodoProgress({
  personalTasks,
  setPersonalTasks,
  professionalTasks,
  setProfessionalTasks,
  percentage,
}) {
  const togglePersonal = (index) => {
    const updated = [...personalTasks];

    updated[index].completed =
      !updated[index].completed;

    setPersonalTasks(updated);
  };

  const toggleProfessional = (index) => {
    const updated = [...professionalTasks];

    updated[index].completed =
      !updated[index].completed;

    setProfessionalTasks(updated);
  };

  const deletePersonal = (index) => {
    setPersonalTasks(
      personalTasks.filter((_, i) => i !== index)
    );
  };

  const deleteProfessional = (index) => {
    setProfessionalTasks(
      professionalTasks.filter((_, i) => i !== index)
    );
  };

  const getPriorityColor = (priority) => {
    if (priority === "High") return "#FFB3B3";
    if (priority === "Medium") return "#FFE7A3";
    return "#CFFFD0";
  };

  return (
    <Card title="✅ To-Do Progress">
      <h3>{percentage}% Completed</h3>

      <div
        style={{
          background: "#eee",
          height: "15px",
          borderRadius: "20px",
          overflow: "hidden",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "#8BE28B",
          }}
        />
      </div>

      <h3>🌱 Personal</h3>

      {personalTasks.map((task, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "10px",
          }}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              togglePersonal(index)
            }
          />

          <span
            style={{
              background: getPriorityColor(
                task.priority
              ),
              padding: "4px 10px",
              borderRadius: "10px",
              fontSize: "12px",
            }}
          >
            {task.priority}
          </span>

          <span>{task.text}</span>

          <button
            onClick={() =>
              deletePersonal(index)
            }
          >
            ❌
          </button>
        </div>
      ))}

      <h3 style={{ marginTop: "20px" }}>
        💼 Professional
      </h3>

      {professionalTasks.map((task, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "10px",
          }}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              toggleProfessional(index)
            }
          />

          <span
            style={{
              background: getPriorityColor(
                task.priority
              ),
              padding: "4px 10px",
              borderRadius: "10px",
              fontSize: "12px",
            }}
          >
            {task.priority}
          </span>

          <span>{task.text}</span>

          <button
            onClick={() =>
              deleteProfessional(index)
            }
          >
            ❌
          </button>
        </div>
      ))}
    </Card>
  );
}

export default TodoProgress;