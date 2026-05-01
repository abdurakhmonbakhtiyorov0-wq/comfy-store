import { Outlet, Navigate } from "react-router";

const ProtectedRoutes = () => {
  const savedUser = JSON.parse(localStorage.getItem("user"));

  const isAuth = savedUser && savedUser.confirmed === true;

  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutes;
