import React, { useState } from "react";
import { TodoProps, TodoContextType } from "../TodoTypes";

export const TodoContext = React.createContext<TodoContextType | null>(null);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [todos, setTodos] = useState<TodoProps[]>([]);

  const addNewTodo = (todo: TodoProps) => {
    const newTodo: TodoProps = {
      id: Math.random(),
      date: todo.date,
      task: todo.task,
      deadline: todo.deadline,
      notes: todo.notes,
      isCompleted: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((data) => data.id !== id));
  };

  return (
    <TodoContext.Provider value={{ todos, addNewTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
};
