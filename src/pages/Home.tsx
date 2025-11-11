import TodoHeader from "../components/Header";
import TodoFilterTabs from "../components/FilterTabs";
import TodoList from "../components/TodoList";
import { useState } from "react";
import { TodoFilterType } from "../TodoTypes";
import TodoForm from "../components/Form";

export default function TodoHome() {
  const [activeTab, setActiveTab] = useState<TodoFilterType>("Day");
  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => setShowForm((prev) => !prev);

  return (
    <div className="homeContainer">
      <TodoHeader />
      <TodoFilterTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <TodoList activeTab={activeTab} setActiveTab={setActiveTab} />
      {showForm && <TodoForm />}
      <div className="homeBtnWrapper">
        <button className="openFormBtn" onClick={toggleForm}>
          {showForm ? "x" : "+"}
        </button>
      </div>
    </div>
  );
}
