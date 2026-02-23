import { Link } from "react-router-dom";

/* eslint-disable react/prop-types */
const DriverCard = ({ driver }) => {
  const { _id, name, photo, licenseNo, contactNumber, rating, age, gender } =
    driver;
  return (
    <div className="driver-card d-flex align-items-center gap-3 ">
      <div className="driverPhoto">
        <img src={photo} alt="" />
      </div>
      <div className="driverDetails">
        <p className="m-0 driverName">{name}</p>
        <div className="d-flex flex-row align-items-center justify-content-between ">
          <p className="m-0">Age : {age}</p>
          <p className="m-0">Gender : {gender}</p>
          <p className="m-0">Rating: {rating}</p>
        </div>
        <p className="m-0">License No: {licenseNo}</p>
        <p className="m-0">
          Total Sleep Records:{" "}
          {driver.totalReport.sleepRecords.length.toLocaleString("en-US", {
            minimumIntegerDigits: 2,
            useGrouping: false,
          })}
        </p>
        <p className="m-0">Contact Number: {contactNumber}</p>
        <div className=" d-flex justify-content-between gap-3  ">
          <Link to={`/sleep-records/${_id}`}>
            <div className="count-btn">Sleep Records</div>
          </Link>
          <Link to={`/driver-profile/${_id}`}>
            <div className="count-btn">Details</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DriverCard;
