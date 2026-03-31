import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";

import ProtectedRoutes from "./components/ProtectedRoutes";

import MainLayout from "./layout/MainLayout";
import Recipe from "./pages/Recipe";
import Create from "./pages/Create";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SingleTodo from "./pages/SingleTodo";
import RegisterLayout from "./layout/RegisterLayout";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/config";
import Profile from "./pages/Profile";
import { useGlobalContext } from "./hooks/useGlobalContext";
import { useEffect } from "react";
function App() {
  const { user, dispatch, authReady } = useGlobalContext();

  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoutes user={user}>
          <MainLayout />
        </ProtectedRoutes>
      ),
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/singleTodo/:id",
          element: <SingleTodo />,
        },
        {
          path: "/create",
          element: <Create />,
        },
        {
          path: "/recipe/:id",
          element: <Recipe />,
        },
        {
          path: "/profile",
          element: <Profile />,
        },
      ],
    },
    {
      path: "/",
      element: <RegisterLayout />,
      children: [
        { path: "/login", element: user ? <Navigate to="/" /> : <Login /> },
        {
          path: "/register",
          element: user ? <Navigate to="/" /> : <Register />,
        },
      ],
    },
  ]);
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      dispatch({ type: "login", payload: user });
      dispatch({ type: "authReady" });
    });
  }, []);
  return <>{authReady && <RouterProvider router={routes} />}</>;
}

export default App;
