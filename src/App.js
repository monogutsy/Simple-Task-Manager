import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./taskSlice";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();
  const taskItems = useSelector((state) => state.tasks.taskList);
  const addTaskHandler = () => {
    if (inputValue.trim() === "") {
      return;
    }
    dispatch(addTask(inputValue));
    setInputValue("");
  };

  return (
    <div className="container">
      <div className="task-card">
        <h1>Task Manager</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <button onClick={addTaskHandler}>Add Task</button>
        </div>

        <div className="tasks">
          {taskItems.length === 0 ? (
            <p className="empty">No tasks added yet.</p>
          ) : (
            <ul>
              {taskItems.map((task, index) => (
                <li key={index}>• {task}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;