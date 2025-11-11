import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import { FC } from "react";
import { TodoProvider } from "./context/TodoContext";

import TodoHome from "./pages/Home";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<TodoHome />} />
    </>
  )
);

const App: FC = () => {
  return (
    <div>
      <TodoProvider>
        <RouterProvider router={router} />
      </TodoProvider>
    </div>
  );
};

export default App;
