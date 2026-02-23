import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GlobalContext } from "../../App";
import ContentHeader from "../ContentHeader/ContentHeader";
import Loader from "../Loader/Loader";
import DriverProfileContent from "./DriverProfileContent";
import ProfileSideBar from "./ProfileSideBar";
import SideBar from "./SideBar";

const DriverProfile = () => {
  const { allDrivers, setAllDrivers } = useContext(GlobalContext);
  const [driver, setDriver] = useState({});
  const { id } = useParams();
  const [isLoaded, setIsLoaled] = useState(false);
  const [isDriverFounded, setIsDriverFounded] = useState(false);

  useEffect(() => {
    let foundedDriver;
    if (allDrivers.length > 0) {
      foundedDriver = allDrivers.find((driver) => driver._id == id);
      console.log("founded driver result", foundedDriver);
      if (foundedDriver != undefined || null || {}) {
        setIsDriverFounded(true);
      }
    }
    if (isDriverFounded) {
      console.log("code executed from if part", `driver details of ${id}`);
      setDriver(foundedDriver);
      setIsLoaled(true);
    } else {
      console.log("code executed from else part", `driver details of ${id}`);
      fetch(`http://localhost:3000/driver-list/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setDriver(data);
          setIsLoaled(true);
          console.log("data fetched", data);
        })
        .catch((error) => console.log(error));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // if (!dataLoaded) {
  //   return <Loader />;
  // }

  return (
    <div className="driver-profile-page">
      <SideBar />
      <div className="main-content">
        <ContentHeader title={"Driver Report"} />
        {isLoaded ? (
          <DriverProfileContent driver={driver} />
        ) : (
          <div className="driver-profile-contents">
            <Loader />
          </div>
        )}
      </div>
      {isLoaded ? (
        <ProfileSideBar driver={driver} />
      ) : (
        <div className="profile-sidebar">
          <Loader />
        </div>
      )}
    </div>
  );
};

export default DriverProfile;
