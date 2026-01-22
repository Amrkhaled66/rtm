import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "src/context/auth.context";
import routes from "@/config/paths";
const AuthGuard = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={routes.signin} replace />;
  }

  return children;
};

export default AuthGuard;
