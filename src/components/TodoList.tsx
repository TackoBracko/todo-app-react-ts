import { TodoContextType, TodoFilterProps } from "../TodoTypes";
import { TodoContext } from "../context/TodoContext";
import Confetti from "react-confetti";
import React from "react";
import Todo from "./Todo";

export default function TodoList({ activeTab }: TodoFilterProps) {
  const { todos } = React.useContext(TodoContext) as TodoContextType;
  const today = new Date();

  const currentWeek = (date: Date) => {
    const weekDay = (today.getDay() + 6) % 7;
    const monthDay = today.getDate();
    const mondayThisWeek = monthDay - weekDay;

    const startOfThisWeek = new Date(+today);
    startOfThisWeek.setDate(mondayThisWeek);
    startOfThisWeek.setHours(0, 0, 0, 0);

    const startOfNextWeek = new Date(+startOfThisWeek);
    startOfNextWeek.setDate(mondayThisWeek + 7);

    return date >= startOfThisWeek && date < startOfNextWeek;
  };

  const filterTodos = todos.filter((todo) => {
    const selectedDate = new Date(todo.date);

    if (activeTab === "Day") {
      return selectedDate.toDateString() === today.toDateString();
    }

    if (activeTab === "Week") {
      return currentWeek(selectedDate);
    }

    if (activeTab === "Month") {
      return (
        selectedDate.getMonth() === today.getMonth() &&
        selectedDate.getFullYear() === today.getFullYear()
      );
    }

    return true;
  });

  const allCompleted =
    filterTodos.length > 0 && filterTodos.every((todo) => todo.isCompleted);

  return (
    <>
      <section className="listSection">
        <div className="taskBox">
          {filterTodos.length > 0 ? (
            filterTodos.map((todo) => <Todo key={todo.id} todo={todo} />)
          ) : (
            <p>No tasks for today</p>
          )}
        </div>
        {allCompleted && <Confetti />}
      </section>
    </>
  );
}
