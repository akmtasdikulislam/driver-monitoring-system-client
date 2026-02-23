import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { GlobalContext } from "../../App";

const PrivateRoute = ({ children }) => {
  let location = useLocation();
  const { loginDetails } = useContext(GlobalContext);

  if (!loginDetails.email) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
