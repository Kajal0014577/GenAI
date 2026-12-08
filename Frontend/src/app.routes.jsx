import {createBrowserRouter, Navigate} from "react-router";
import Login from "./features/pages/Login";
import Register from "./features/pages/Register";
import Protected from "./features/interview/component/protected";
import Home from "./features/interview/page/home";
import Interview from "./features/interview/page/interview";
export const router = createBrowserRouter([
  {
    path: "/",
    element:<Protected><Home/></Protected>
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
    {
    path: "/interview/:InterviewId",
    element:<Protected><Interview/></Protected>
  }
])