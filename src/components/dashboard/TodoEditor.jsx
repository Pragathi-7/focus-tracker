import { useState } from "react";
import Card from "../common/Card";
import { buttonStyle } from "../../styles/theme";

function TodoEditor({
  personalTasks,
  setPersonalTasks,
  professionalTasks,
  setProfessionalTasks,
}) {
  const [personalInput, setPersonalInput] = useState("");
  const [professionalInput, setProfessionalInput] = useState("");

  const [personalPriority, setPersonalPriority] =
    useState("Medium");

  const [professionalPriority, setProfessionalPriority] =
    useState("Medium");

  const addPersonalTask = () => {
    if (!personalInput.trim()) return;

    setPersonalTasks([
      ...personalTasks,
      {
        text: personalInput,
        completed: false,
        priority: personalPriority,
      },
    ]);

    setPersonalInput("");
  };

  const addProfessionalTask = () => {
    if (!professionalInput.trim()) return;

    setProfessionalTasks([
      ...professionalTasks,
      {
        text: professionalInput,
        completed: false,
        priority: professionalPriority,
      },
    ]);

    setProfessionalInput("");
  };

  return (
    <Card title="📝 To-Do List Editor">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "#DFF7E2",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>🌱 Personal Well Being</h3>

          <input
            value={personalInput}
            onChange={(e) =>
              setPersonalInput(e.target.value)
            }
            placeholder="Add personal task"
            style={{
              width: "calc(100% - 24px)",
boxSizing: "border-box",
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              marginBottom: "10px",
            }}
          />

          <select
            value={personalPriority}
            onChange={(e) =>
              setPersonalPriority(e.target.value)
            }
            style={{
              width: "90%",
              padding: "12px",
              borderRadius: "12px",
              marginBottom: "10px",
            }}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button
            style={buttonStyle}
            onClick={addPersonalTask}
          >
            Add Task
          </button>
        </div>

        <div
          style={{
            background: "#FFE4D6",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h3>💼 Professional Tasks</h3>

          <input
            value={professionalInput}
            onChange={(e) =>
              setProfessionalInput(e.target.value)
            }
            placeholder="Add professional task"
            style={{
              width: "calc(100% - 24px)",
boxSizing: "border-box",
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              marginBottom: "10px",
            }}
          />

          <select
            value={professionalPriority}
            onChange={(e) =>
              setProfessionalPriority(e.target.value)
            }
            style={{
              width: "90%",
              padding: "12px",
              borderRadius: "12px",
              marginBottom: "10px",
            }}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button
            style={buttonStyle}
            onClick={addProfessionalTask}
          >
            Add Task
          </button>
        </div>
      </div>
    </Card>
  );
}

export default TodoEditor;