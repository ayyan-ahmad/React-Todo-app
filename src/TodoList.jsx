import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import "./TodoList.css";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "Learn React", id: uuidv4(), isDone: false },
  ]); // we are using useState to create a state variable called todos and a function called setTodos to update the state. We are initializing the state with an array of objects, where each object represents a todo item with a task and an id. We are using uuidv4 to generate a unique id for each todo item.

  let [newTodo, setNewTodo] = useState(""); // we are using useState to create a state variable called newTodo and a function called setNewTodo to update the state. We are initializing the state with an empty string, which will be used to store the value of the input field where we will enter a new todo item.

  // we are creating a function called addNewTask that will be called when we click the "Add Task" button.
  let addNewTask = () => {
    setTodos((prevTodo) => {
      return [...prevTodo, { task: newTodo, id: uuidv4(), isDone: false }];
    });
    setNewTodo("");
  };

  // we are creating a function called updateTodoValue that will be called when we change the value of the input field.
  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  // we are creating a function called deleteTodo that will be called when we click the "Delete" button next to a todo item.
  let deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  let markAllDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        return { ...todo, isDone: true };
      }),
    );
  };

  // we are creating a function called markAsDone
  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isDone: true };
        } else {
          return todo;
        }
      }),
    );
  };

  return (
    <div className="container">
      <h2>Todo App</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Add a new task"
          value={newTodo}
          onChange={updateTodoValue}
        />
        <button className="add-btn" onClick={addNewTask}>
          Add Task
        </button>
      </div>

      <hr />
      <h4>Tasks Todo</h4>

      <ul className="todo-list">
        {/* we are using the map method to iterate over the todos array and render a list item for each todo item. */}
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span className={todo.isDone ? "done" : ""}>{todo.task}</span>

            <div>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>

              <button className="done-btn" onClick={() => markAsDone(todo.id)}>
                Mark As Done
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button className="mark-all-btn" onClick={markAllDone}>
        Mark All As Done
      </button>
    </div>
  );
}
