import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "src/context/auth.context";
import paths from "@/config/paths";
const OnlyGuest = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? (
    <>{children}</>
  ) : (
    <>
      <Navigate to={paths.profile} replace />
    </>
  );
};

export default OnlyGuest;
