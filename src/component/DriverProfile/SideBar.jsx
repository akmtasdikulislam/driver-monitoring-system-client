import {
  AiOutlineFileSearch,
  AiOutlineHome,
  AiOutlineTeam,
  AiOutlineUserAdd,
} from "react-icons/ai";
import { NavLink } from "react-router-dom";
import logo from "../../images/logo.png";

const SideBar = () => {
  return (
    <div className="sidebar">
      <img src={logo} alt="Driver Monitoring System" />

      <div className="link-group">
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
          end
        >
          <AiOutlineFileSearch className="icon" /> <p>License Check</p>
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
