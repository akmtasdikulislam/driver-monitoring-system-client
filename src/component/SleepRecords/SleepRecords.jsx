import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NoDataFound from "../DriverProfile/NoDataFound";
import HorizontalNavBar from "../HorizontalNavBar/HorizontalNavBar";
import Loader from "../Loader/Loader";
import Row from "../Row/Row";

const SleepRecords = () => {
  let [sleepRecord, setSleepRecord] = useState([]);
  const [isSleepRecordLoaded, setIsSleepRecordLoaded] = useState(false);
  const fetchRecord = (email) => {
    // "https://weary-waistcoat-mite.cyclic.app/sleep-count";
    fetch(`http://localhost:3000/sleep-count/${email}`)
      .then((response) => response.json())
      .then((result) => {
        setSleepRecord(result);
        setIsSleepRecordLoaded(true);
      });
  };
  const [driver, setDriver] = useState({});
  const { id } = useParams();
  const [isLoaded, setIsLoaled] = useState(false);
  useEffect(() => {
    fetch(`http://localhost:3000/driver-list/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setDriver(data);
        setIsLoaled(true);
        fetchRecord(data.email);
      })
      .catch((error) => console.log(error));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const {
    name,
    photo,
    dob,
    licenseNo,
    licenseType,
    contactNumber,
    rating,
    age,
    gender,
    vehicleDetails,
    email,
  } = driver;
  return (
    <div className="content sleep-records-page">
      <HorizontalNavBar />
      {isLoaded ? (
        <>
          <p className="heading">Displaying Sleep Records of</p>
          <div className="driver-card d-flex align-items-center gap-3 ">
            <div className="driverPhoto">
              <img src={photo} alt="" />
            </div>
            <div className="driverDetails">
              <p className="m-0 driverName">{name}</p>
              <div className="d-flex flex-row align-items-center justify-content-between ">
                <p className="m-0">Age : {age}</p>
                <p className="m-0">Gender : {gender}</p>
                <p className="m-0">Date of brth: {dob}</p>
                <p className="m-0">Rating: {rating}</p>
              </div>

              <div className="d-flex flex-row align-items-center justify-content-between ">
                <div className="col-7">
                  <p className="m-0">License No: {licenseNo}</p>
                  <p className="m-0">
                    BRTA Number : {vehicleDetails.BRTANumber}
                  </p>
                  <p className="m-0">
                    Total Sleep Records:{" "}
                    {driver.totalReport.sleepRecords.length.toLocaleString(
                      "en-US",
                      {
                        minimumIntegerDigits: 2,
                        useGrouping: false,
                      }
                    )}
                  </p>
                  <p className="m-0">Contact Number: {contactNumber}</p>
                </div>

                <div className="col-5">
                  <p className="m-0">License Type: {licenseType}</p>
                  <p className="m-0">
                    Vehicle Model : {vehicleDetails.vehicleName}
                  </p>
                  <p className="m-0">
                    Total Accident Count:{" "}
                    {driver.totalReport.accidentRecords.length.toLocaleString(
                      "en-US",
                      {
                        minimumIntegerDigits: 2,
                        useGrouping: false,
                      }
                    )}
                  </p>
                  <p className="m-0">E-mail: {email}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="sleep-table">
            <h5>Sleep Records Table</h5>{" "}
            <button
              className="count-btn position-absolute"
              onClick={() => fetchRecord()}
            >
              Refresh
            </button>
            <div className="count">Total : {sleepRecord.length}</div>
            <table cellSpacing="0">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Duration</th>
                </tr>
              </thead>

              <tbody>
                {isSleepRecordLoaded ? (
                  sleepRecord.length > 0 ? (
                    sleepRecord.map((record) => (
                      <Row key={record._id} info={record} />
                    ))
                  ) : (
                    <NoDataFound />
                  )
                ) : (
                  <tr className="loader-tr">
                    <td className="loader-td">
                      <Loader />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default SleepRecords;
