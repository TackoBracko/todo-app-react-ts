import React, { useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { TodoProps, TodoContextType } from "../TodoTypes";
import { Form } from "react-router-dom";

export default function TodoForm() {
  const { addNewTodo } = React.useContext(TodoContext) as TodoContextType;
  const [newTask, setNewTask] = useState<TodoProps>({
    id: Date.now(),
    date: "",
    task: "",
    deadline: "",
    notes: "",
    isCompleted: false,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewTask((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCreateTodo();
  };

  const handleCreateTodo = () => {
    if (!newTask.task.trim()) {
      alert("Please, enter some tasks for youself, you have to do something");
    }

    const newTodo: TodoProps = {
      id: Date.now(),
      date: newTask.date,
      task: newTask.task,
      deadline: newTask.deadline,
      notes: newTask.notes,
      isCompleted: false,
    };

    addNewTodo(newTodo);
    console.log(newTodo);
    setNewTask({
      id: Math.random(),
      date: "",
      task: "",
      deadline: "",
      notes: "",
      isCompleted: false,
    });
  };

  return (
    <>
      <section className="formSection">
        <h3>Add Task</h3>

        <Form className="todoForm" onSubmit={handleFormSubmit}>
          <div className="todoInput">
            <label>Task Name</label>
            <input
              type="text"
              name="task"
              value={newTask.task}
              onChange={handleInputChange}
            />
          </div>

          <div className="todoInput">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={newTask.date}
              onChange={handleInputChange}
            />
          </div>

          <div className="todoInput">
            <label>Deadline</label>
            <input
              type="text"
              name="deadline"
              value={newTask.deadline}
              onChange={handleInputChange}
            />
          </div>

          <div className="todoInput">
            <label>Notes</label>
            <textarea
              name="notes"
              placeholder="Add some details..."
              value={newTask.notes}
              onChange={handleInputChange}
            />
          </div>
        </Form>

        <button type="submit" onClick={handleCreateTodo}>
          Add
        </button>
      </section>
    </>
  );
}
