"use client";
import { useState } from "react";
import "./index.css";
import ShortUniqueId from "short-unique-id";

export default function Home() {
  const [state, setState] = useState("All");
  const [todos, SetTodos] = useState([]);
  const uid = new ShortUniqueId();
  const [inputValue, setInputValue] = useState("");
  const deleteMybutton = (id) => {
    SetTodos((prevToDo) => prevToDo.filter((item) => item.id !== id));
  };

  const handleChangeAllbutton = () => {
    setState("All");
  };

  const handleChangeActivebutton = () => {
    setState("Active");
  };
  const handleChangeCompletebutton = () => {
    setState("Complete");
  };

  const handleInputvalue = (event) => {
    setInputValue(event.target.value);
  };
  const handleAddbutton = () => {
    if (!inputValue.trim()) return;
    const uidWithTimestamp = uid.stamp(32);

    SetTodos([
      ...todos,
      { todo: inputValue, state: "Active", id: uidWithTimestamp },
    ]);
    setInputValue("");
  };
  console.log("this is state value", state);
  console.log("this is input value", inputValue);
  console.log("this is todos value", todos);

  const myCheckbox = (id) => {
    SetTodos((prevToDo) =>
      prevToDo.map((item) =>
        item.id === id
          ? {
              ...item,
              state: item.state == "Active" ? "Complete" : "Active",
            }
          : item
      )
    );
  };
  const filteredTodos =
    state === "All" ? todos : todos.filter((todo) => todo.state === state);

  return (
    <div className="container">
      <div className="main">
        <div className="small">
          <div>
            <h1 className="hello">To-Do list</h1>
            <div className="big">
              <input
                className="task"
                placeholder="Add a new task..."
                onChange={handleInputvalue}
                value={inputValue}
              ></input>
              <button onClick={handleAddbutton} className="plus">
                Add
              </button>
            </div>
          </div>
          <div className="huge">
            <button
              onClick={handleChangeAllbutton}
              style={{
                backgroundColor: state === "All" ? "#4e81ee" : "white",
                color: state === "All" ? "#f9f9f9" : "black",
              }}
              className="thre"
            >
              All
            </button>
            <button
              onClick={handleChangeActivebutton}
              style={{
                backgroundColor: state === "Active" ? "#4e81ee" : "white",
                color: state === "Active" ? "#f9f9f9" : "black",
              }}
              className="second"
            >
              Active
            </button>
            <button
              onClick={handleChangeCompletebutton}
              style={{
                backgroundColor: state === "Complete" ? "#4e81ee" : "white",
                color: state === "Complete" ? "#f9f9f9" : "black",
              }}
              className="third"
            >
              Completed
            </button>
          </div>
          <div className="first"></div>
          {filteredTodos.map((todo) => {
            return (
              <div key={todo.id} className="todo">
                <input
                  className="type"
                  type="checkbox"
                  onChange={() => myCheckbox(todo.id)}
                />
                <p>{todo.todo}</p>

                <button
                  className="button"
                  onClick={() => deleteMybutton(todo.id)}
                >
                  delete
                </button>
              </div>
            );
          })}

          <p className="text2">No tasks yet.Add one above!</p>
        </div>
        <p className="text3">
          Powered by <span style={{ color: "blue" }}>Pinecone academy</span>
        </p>
      </div>
    </div>
  );
}
