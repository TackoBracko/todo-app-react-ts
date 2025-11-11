export interface TodoProps {
  id: number;
  date: string;
  task: string;
  deadline: string;
  notes: string;
  isCompleted: boolean;
}

export type TodoContextType = {
  todos: TodoProps[];
  addNewTodo: (todo: TodoProps) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
};

export type TodoFilterType = "Day" | "Week" | "Month";

export type TodoFilterProps = {
  activeTab: TodoFilterType;
  setActiveTab: React.Dispatch<React.SetStateAction<TodoFilterType>>;
};

export type TodoItemProps = {
  todo: TodoProps;
};
