import { Link } from "react-router-dom";
import logo from "../../images/logo.png";

const Logo = () => {
  return (
    <Link to={"/"}>
      <img className="logo" src={logo} alt="Driver Monitoring System" />
    </Link>
  );
};

export default Logo;
