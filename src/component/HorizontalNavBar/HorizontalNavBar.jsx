import { useContext } from "react";
import {
  AiOutlineFileSearch,
  AiOutlineHome,
  AiOutlineTeam,
  AiOutlineUserAdd,
} from "react-icons/ai";
import { NavLink } from "react-router-dom";
import { GlobalContext } from "../../App";
import AdminNavItem from "../AdminNavItem/AdminNavItem";
import Logo from "../Logo/Logo";

const HorizontalNavBar = () => {
  const { isUserLoggedIn } = useContext(GlobalContext);

  return (
    <header className="position-relative horizontal-navbar">
      <Logo />
      <div className="link-group d-flex gap-4 align-items-start ">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? `link link-active` : "link")}
          end
        >
          <AiOutlineHome className="icon" /> <p>Home</p>
        </NavLink>
        <NavLink
          to="/driver-list"
          className={({ isActive }) => (isActive ? `link link-active` : "link")}
        >
          <AiOutlineTeam className="icon" /> <p>Driver List</p>
        </NavLink>
        <NavLink
          to="/add-new-driver"
          className={({ isActive }) => (isActive ? `link link-active` : "link")}
        >
          <AiOutlineUserAdd className="icon" /> <p>Add New Driver</p>
        </NavLink>
        <NavLink
          to="/license-check"
          className={({ isActive }) => (isActive ? `link link-active` : "link")}
        >
          <AiOutlineFileSearch className="icon" /> <p>License Check</p>
        </NavLink>
        {isUserLoggedIn ? (
          <AdminNavItem />
        ) : (
          <NavLink to="/login">
            <div className="count-btn admin-btn">Login</div>
          </NavLink>
        )}
      </div>
    </header>
  );
};

export default HorizontalNavBar;
