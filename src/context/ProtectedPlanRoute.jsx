import { Navigate } from "react-router-dom";
import { getLocalStorageSafe } from "../store/AuthStore";

const ProtectedPlanRoute = ({ children }) => {
  const userInfo = getLocalStorageSafe("userData");

  if (!userInfo?.status || !userInfo?.email) {
    return <Navigate to="/authentication" replace />;
  }

  return children;
};

export default ProtectedPlanRoute;
