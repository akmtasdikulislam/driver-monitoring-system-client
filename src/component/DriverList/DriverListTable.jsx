/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../App";
import Loader from "../Loader/Loader";
import TableRow from "./TableRow";

const DriverListTable = () => {
  const { allDrivers, setAllDrivers } = useContext(GlobalContext);
  const [isLoaded, setIsLoaled] = useState(false);
  useEffect(() => {
    if (allDrivers.length > 0) {
      console.log("driver-list-table page", "code executed from if part");
      setIsLoaled(true);
    } else {
      console.log("driver-list-table page", "code executed from else part");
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
    <div className="driver-list-table">
      {isLoaded ? (
        <>
          <p className="count mb-3  float-end ">
            Total:{" "}
            {allDrivers.length.toLocaleString("en-US", {
              minimumIntegerDigits: 2,
              useGrouping: false,
            })}
          </p>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>License Number</th>
                <th>BRTA Number</th>
                <th>Rating </th>
                <th>Total Sleep </th>
                <th>Total Accident </th>
                <th>Contact Number</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {allDrivers.map((driver) => (
                <TableRow key={driver._id} driver={driver} />
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default DriverListTable;
