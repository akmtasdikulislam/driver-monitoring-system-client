/* eslint-disable react/prop-types */
import Data from "./Data";
import MiniTable from "./MiniTable";

const DriverProfileContent = ({ driver }) => {
  const { dailyReport, totalReport, vehicleDetails } = driver;
  const {
    drivingTime,
    averageSpeed,
    maximumSpeed,
    sleepRecords,
    accidentRecords,
  } = dailyReport;
  // const {drivingTime, averageSpeed, maximumSpeed, sleepRecords, AccidentRecords} = totalReport;
  const {
    vehicleName,
    vehiclePhoto,
    BRTANumber,
    BRTAIssueDate,
    BRTAExpiaryDate,
    EngineNumber,
    EngineType,
    seatCapacity,
  } = vehicleDetails;
  return (
    <div className="driver-profile-contents">
      <h5>Daily Report</h5>
      <div className="daily-report d-flex flex-row align-items-center  justify-content-between">
        <div className="report-data">
          <Data title={"Driving Time"} data={drivingTime} />
          <Data title={"Average Speed"} data={averageSpeed} />
          <Data title={"Maximum Speed"} data={maximumSpeed} />
        </div>
        <MiniTable title={"Sleep Records"} records={sleepRecords} />
        <MiniTable title={"Accident Records"} records={accidentRecords} />
      </div>
      <h5 className="report-title">Total Report</h5>
      <div className="total-report d-flex flex-row align-items-center  justify-content-between">
        <div className="report-data">
          <Data title={"Driving Time"} data={totalReport.drivingTime} />
          <Data title={"Average Speed"} data={totalReport.averageSpeed} />
          <Data title={"Maximum Speed"} data={totalReport.maximumSpeed} />
        </div>
        <MiniTable title={"Sleep Records"} records={totalReport.sleepRecords} />
        <MiniTable
          title={"Accident Records"}
          records={totalReport.accidentRecords}
        />
      </div>
      <h5 className="report-title">Vehicle Details</h5>
      <div className="vehicle-details row justify-content-between ">
        <div className="col-3 d-flex flex-column justify-content-center align-items-center ">
          <img className="vehicle-photo mt-2" src={vehiclePhoto} alt="" />
          <p className="vehicle-name ">{vehicleName}</p>
        </div>
        <div className="col-3">
          <div className="row mb-4">
            <Data title={"BTRA Number"} data={BRTANumber} />
          </div>
          <div className="row">
            <Data title={"Engine Number"} data={EngineNumber} />
          </div>
        </div>
        <div className="col-3">
          <div className="row mb-4 ">
            <Data title={"Issue Date"} data={BRTAIssueDate} />
          </div>
          <div className="row mb-4">
            <Data title={"Expiary Date"} data={BRTAExpiaryDate} />
          </div>
        </div>
        <div className="col-3">
          <div className="row mb-4">
            <Data title={"Seat Capacity"} data={seatCapacity} />
          </div>
          <div className="row">
            <Data title={"Engine Type"} data={EngineType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfileContent;
