import { getAuth, signOut } from "firebase/auth";
import { useContext } from "react";
import { AiFillCaretDown, AiOutlineLogout } from "react-icons/ai";
import { GlobalContext } from "../../App";
import { app } from "../../firebase.config";
import adminPhoto from "../../images/profilePhoto.jpg";

const AdminNavItem = () => {
  const { setLoginDetails, setIsUserLoggedIn, loginDetails } =
    useContext(GlobalContext);
  const handleClick = () => {
    document.getElementById("logout").style.opacity = "0";
    document.getElementById("logout").style.display = "flex";
    document.getElementById("logout").style.animation =
      "fade-in .3s ease-out forwards";
    if (document.getElementById("invisible-overlay") == null) {
      const currentPage = document.querySelector(".content");
      const invisibleOverlay = document.createElement("div");
      invisibleOverlay.id = "invisible-overlay";
      currentPage.appendChild(invisibleOverlay);
      invisibleOverlay.addEventListener("click", () => {
        document.getElementById("logout").style.animation =
          "fade-out .3s ease-out forwards";
        setTimeout(() => {
          document.getElementById("invisible-overlay").remove();
          console.log("removing logout from ui");
          document.getElementById("logout").style.display = "none";
        }, 299);
      });
    }
  };
  const handleLogout = () => {
    const auth = getAuth(app);
    signOut(auth)
      .then(() => {
        // Sign-out successful.
        setIsUserLoggedIn(false);
        setLoginDetails({});
      })
      .catch((error) => {
        // An error happened.
        console.log("error happend while signing out", error);
      });
  };
  return (
    <>
      <div className="adminPhoto">
        <img src={loginDetails.photoURL || adminPhoto} alt="" />
        <div
          className="down-arrow d-flex align-items-center justify-content-center "
          onClick={() => handleClick()}
        >
          <AiFillCaretDown className="arrow-icon" />
        </div>
        <div id="dropdownMenu">
          {/* <div
            id="logout"
            className=" flex-row gap-3 align-items-center"
            onClick={console.log("notification clicked")}
          >
            <AiOutlineBell className="logout-icon" />
            <p>Notification</p>
          </div>{" "} */}
          <div
            id="logout"
            className=" flex-row gap-3 align-items-center"
            onClick={() => handleLogout()}
          >
            <AiOutlineLogout className="logout-icon" />
            <p>Logout</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminNavItem;
