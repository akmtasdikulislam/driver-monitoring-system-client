/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../App";
import HorizontalNavBar from "../HorizontalNavBar/HorizontalNavBar";
import Loader from "../Loader/Loader";
import DriverCard from "./DriverCard";

const AllDriversCards = () => {
  const { allDrivers, setAllDrivers } = useContext(GlobalContext);
  const [isLoaded, setIsLoaled] = useState(false);

  useEffect(() => {
    if (allDrivers.length > 0) {
      setIsLoaled(true);
    } else {
      fetch("http://localhost:3000/driver-list")
        .then((response) => response.json())
        .then((data) => {
          setAllDrivers(data);
          setIsLoaled(true);
        })
        .catch((error) => console.log(error));
    }
  }, []);
  return (
    <div className="content all-drivers-card-page">
      <HorizontalNavBar />
      <div className="cards-container">
        <p className="count">
          Total:{" "}
          {allDrivers.length.toLocaleString("en-US", {
            minimumIntegerDigits: 2,
            useGrouping: false,
          })}
        </p>
        {isLoaded ? (
          allDrivers.map((driver) => (
            <DriverCard key={driver._id} driver={driver} />
          ))
        ) : (
          <Loader />
        )}
      </div>
    </div>
  );
};

export default AllDriversCards;
