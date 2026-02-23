import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { GlobalContext } from "../../App";

const PublicRoute = ({ children }) => {
  let location = useLocation();
  const { loginDetails } = useContext(GlobalContext);
  let redirectLocation;
  if (location.state != null) {
    let { from } = location.state;
    redirectLocation = from.pathname;
  } else {
    redirectLocation = "/drivers";
  }

  if (loginDetails.email) {
    return (
      <Navigate to={redirectLocation} state={{ from: location }} replace />
    );
  }

  return children;
};

export default PublicRoute;
