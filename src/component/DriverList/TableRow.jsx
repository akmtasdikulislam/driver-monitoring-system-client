/* eslint-disable react/prop-types */
import { NavLink } from "react-router-dom";

const TableRow = ({ driver }) => {
  const {
    _id,
    name,
    photo,
    licenseNo,
    licenseType,
    vehicleDetails,
    totalReport,
    contactNumber,
    rating,
    licenseExpiaryDate,
    age,
    gender,
    email,
  } = driver;
  return (
    <tr>
      <td className="d-flex flex-row align-items-center gap-2 ">
        <div className="driver-photo-mini">
          <img src={photo} alt="" />
        </div>
        <div>
          <p className="primary-td">{name}</p>
          <div>
            <span className="td-sub me-3 secondary-td">Age: {age}</span>
            <span className="td-sub secondary-td">Gender: {gender}</span>
          </div>
        </div>
      </td>
      <td>
        {licenseNo} / {licenseType}
        <p className="secondary-td">Expire Date: {licenseExpiaryDate}</p>
      </td>
      <td>
        {vehicleDetails.BRTANumber}
        <p className="secondary-td">
          Expire Date: {vehicleDetails.BRTAExpiaryDate}
        </p>
      </td>
      <td>{rating}</td>
      <td>
        {totalReport.sleepRecords.length.toLocaleString("en-US", {
          minimumIntegerDigits: 2,
          useGrouping: false,
        })}
      </td>
      <td>
        {totalReport.accidentRecords.length.toLocaleString("en-US", {
          minimumIntegerDigits: 2,
          useGrouping: false,
        })}
      </td>
      <td>{contactNumber}</td>
      <td>{email}</td>
      <td className="action-td">
        <NavLink to={`/driver-profile/${_id}`} className="count-btn view-btn">
          View Details
        </NavLink>
      </td>
    </tr>
  );
};

export default TableRow;
