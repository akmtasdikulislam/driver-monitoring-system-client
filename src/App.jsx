import { getAuth, onAuthStateChanged } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import AddNewDriver from "./component/AddNewDriver/AddNewDriver";
import AllDriversCards from "./component/AllDriverCards/AllDriversCards";
import DriverList from "./component/DriverList/DriverList";
import DriverProfile from "./component/DriverProfile/DriverProfile";
import CreateNewAccount from "./component/Login/CreateNewAccount";
import Login from "./component/Login/Login";
import PrivateRoute from "./component/PrivateRoute/PrivateRoute";
import PublicRoute from "./component/PublicRoute/PublicRoute";
import SleepRecords from "./component/SleepRecords/SleepRecords";
import { app } from "./firebase.config";

export const GlobalContext = createContext();
const App = () => {
  const [allDrivers, setAllDrivers] = useState([]);
  const [loginDetails, setLoginDetails] = useState({});
  let [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const auth = getAuth(app);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user !== null) {
        setLoginDetails(user);
        setIsUserLoggedIn(true);
      } else {
        setLoginDetails({});
        setIsUserLoggedIn(false);
      }
    });
  }, []);
  return (
    <GlobalContext.Provider
      value={{
        allDrivers,
        setAllDrivers,
        loginDetails,
        setLoginDetails,
        isUserLoggedIn,
        setIsUserLoggedIn,
      }}
    >
      <Routes>
        <Route
          exact
          path="/"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/drivers"
          element={
            <PrivateRoute>
              <AllDriversCards />
            </PrivateRoute>
          }
        />

        <Route
          path="/sleep-records/:id"
          element={
            <PrivateRoute>
              <SleepRecords />
            </PrivateRoute>
          }
        />
        <Route
          path="/driver-profile/:id"
          element={
            <PrivateRoute>
              <DriverProfile />
            </PrivateRoute>
          }
        />
        <Route
          path="/driver-list"
          element={
            <PrivateRoute>
              <DriverList />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-new-driver"
          element={
            <PrivateRoute>
              <AddNewDriver />
            </PrivateRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/create-new-account"
          element={
            <PublicRoute>
              <CreateNewAccount />
            </PublicRoute>
          }
        />
      </Routes>
    </GlobalContext.Provider>
  );
};

export default App;
