import React from "react";
import { TodoContext } from "../context/TodoContext";
import { TodoContextType, TodoItemProps } from "../TodoTypes";

export default function Todo({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = React.useContext(
    TodoContext
  ) as TodoContextType;

  const formattedDate = (date: string): string => {
    const todoDate = new Date(date);
    const year = todoDate.getFullYear();
    const month = (todoDate.getMonth() + 1).toString().padStart(2, "0");
    const day = todoDate.getDate().toString().padStart(2, "0");

    return `${day}-${month}-${year}`;
  };

  return (
    <div className={`todoItem ${todo.isCompleted ? "completed" : ""}`}>
      <div className="todoInfo">
        <p>Task for {todo.date && <span>{formattedDate(todo.date)}</span>}</p>

        <h3>
          <span>{todo.task}</span>
          {todo.deadline && `-${todo.deadline}`}
        </h3>
        <p>{todo.notes}</p>
      </div>
      <div className="todoBtns">
        <button onClick={() => toggleTodo(todo.id)}>
          {todo.isCompleted ? "Undo" : "Done"}
        </button>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}
