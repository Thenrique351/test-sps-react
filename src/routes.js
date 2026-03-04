import { createBrowserRouter, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Users from "./pages/Users";
import SignIn from "./pages/SignIn";
import UserEdit, { userLoader } from "./pages/UserEdit";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <SignIn />,
  },
  {
    path: "/users",
    element: (
      <ProtectedRoute>
        <Users />
      </ProtectedRoute>
    ),
  },
  {
    path: "/users/new",
    element: (
      <ProtectedRoute>
        <UserEdit />
      </ProtectedRoute>
    ),
    loader: userLoader,
  },
  {
    path: "/users/edit/:userId",
    element: (
      <ProtectedRoute>
        <UserEdit />
      </ProtectedRoute>
    ),
    loader: userLoader,
    errorElement: <div style={{ padding: 20 }}>Erro ao carregar usuário</div>,
  },
]);

export default router;
