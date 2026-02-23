/* eslint-disable no-unused-vars */
import ContentHeader from "../ContentHeader/ContentHeader";
import SideBar from "../DriverProfile/SideBar";

const AddNewDriver = () => {
  const newDriverData = {
    name: "",
    age: "",
    gender: "",
    rating: "",
    contactNumber: "",
    email: "",
    dob: "",
    nationality: {
      flagURL:
        "https://res.cloudinary.com/disqpzshx/image/upload/v1698891399/caa2wqcbmpkyybpd96ms.png",
      country: "Bangladeshi",
    },
    licenseNo: "",
    licenseType: "",
    licenseIssueDate: "",
    licenseExpiaryDate: "",
    dailyReport: {
      drivingTime: "",
      averageSpeed: "",
      maximumSpeed: "",
      sleepRecords: [
        { time: "", duration: "" },
        { time: "", duration: "" },
        { time: "", duration: "" },
      ],
      accidentRecords: [
        { time: "", location: "" },
        { time: "", location: "" },
        { time: "", location: "" },
        { time: "", location: "" },
      ],
    },
    totalReport: {
      drivingTime: "",
      averageSpeed: "",
      maximumSpeed: "",
      sleepRecords: [
        { date: "", time: "" },
        { date: "", time: "" },
        { date: "", time: "" },
      ],
      accidentRecords: [
        { date: "", time: "" },
        { date: "", time: "" },
        { date: "", time: "" },
      ],
    },
    vehicleDetails: {
      vehicleName: "",
      vehiclePhoto:
        "https://res.cloudinary.com/disqpzshx/image/upload/v1698892822/r6zfm7vc56qzzz41pm9d.png",
      BRTANumber: "",
      BRTAIssueDate: "",
      BRTAExpiaryDate: "",
      EngineNumber: "",
      EngineType: "",
      seatCapacity: "",
    },
  };
  const generatedData = {
    name: "Abdul Karim",
    age: "40",
    gender: "Male",
    rating: "4.2",
    contactNumber: "+8801912345678",
    email: "abdul.karim@gmail.com",
    dob: "20 Mar 1983",
    photo:
      "https://res.cloudinary.com/disqpzshx/image/upload/v1698892888/tzqrirtkuvkri2rvfmpq.jpg",
    nationality: {
      flagURL:
        "https://res.cloudinary.com/disqpzshx/image/upload/v1698891399/caa2wqcbmpkyybpd96ms.png",
      country: "Bangladeshi",
    },
    licenseNo: "DHK-1357924680",
    licenseType: "Professional",
    licenseIssueDate: "20 Mar 2005",
    licenseExpiaryDate: "20 Mar 2025",
    dailyReport: {
      drivingTime: "6 hours",
      averageSpeed: "35 km/h",
      maximumSpeed: "70 km/h",
      sleepRecords: [
        { time: "9:45 pm", duration: "150 seconds" },
        { time: "2:15 pm", duration: "180 seconds" },
        { time: "11:30 am", duration: "90 seconds" },
      ],
      accidentRecords: [
        { time: "1:00 pm", location: "Tejgaon" },
        { time: "4:30 pm", location: "Badda" },
        { time: "6:45 pm", location: "Baridhara" },
        { time: "8:00 pm", location: "Gulshan" },
      ],
    },
    totalReport: {
      drivingTime: "180 hours",
      averageSpeed: "40 km/h",
      maximumSpeed: "90 km/h",
      sleepRecords: [
        { date: "01 Nov 2023", time: "9:45 pm" },
        { date: "02 Nov 2023", time: "10:15 pm" },
        { date: "03 Nov 2023", time: "9:30 pm" },
      ],
      accidentRecords: [
        { date: "01 Nov 2023", time: "1:00 pm" },
        { date: "02 Nov 2023", time: "4:30 pm" },
        { date: "03 Nov 2023", time: "6:45 pm" },
      ],
    },
    vehicleDetails: {
      vehicleName: "Hyundai Sonata 2023",
      vehiclePhoto:
        "https://res.cloudinary.com/disqpzshx/image/upload/v1698892822/r6zfm7vc56qzzz41pm9d.png",
      BRTANumber: "DHK-METRO-GA-2468135",
      BRTAIssueDate: "20 Mar 2017",
      BRTAExpiaryDate: "20 Mar 2027",
      EngineNumber: "FEDCBA0987654321",
      EngineType: "Hybrid",
      seatCapacity: "5",
    },
  };
  return (
    <div className="w-100 h-100 d-flex driver-list-page">
      <SideBar />
      <div className="w-100 h-100 d-flex flex-column ">
        <ContentHeader title={"Add New Driver"} />
        <form action="" className="add-new-driver-form row ">
          <div className="col-4">
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="driverName"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="Age" className="form-label">
                Age
              </label>
              <input
                type="text"
                name="Age"
                id="driverAge"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="Gender" className="form-label">
                Gender
              </label>
              <input
                type="text"
                name="Gender"
                id="driverName"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="Rating" className="form-label">
                Rating
              </label>
              <input
                type="text"
                name="Rating"
                id="driverRating"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="LNo" className="form-label">
                Licence Number
              </label>
              <input
                type="text"
                name="LNo"
                id="driverLNo"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="LIssue" className="form-label">
                License Issue Date
              </label>
              <input
                type="text"
                name="LIssue"
                id="driverLIssue"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="LExpiary" className="form-label">
                License Expiary Date
              </label>
              <input
                type="text"
                name="LExpiary"
                id="driverLExpiary"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="LType" className="form-label">
                License Type
              </label>
              <input
                type="text"
                name="LType"
                id="driverLType"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="DoB" className="form-label">
                Date of Birth
              </label>
              <input
                type="text"
                name="DoB"
                id="driverDoB"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="Nationality" className="form-label">
                Nationality
              </label>
              <input
                type="text"
                name="Nationality"
                id="driverNationality"
                className="form-control"
              />
            </fieldset>
          </div>
          <div className="col-4">
            <h5>Daily Report</h5>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="DailyDrivingTime" className="form-label">
                Daily Driving Time
              </label>
              <input
                type="text"
                name="DailyDrivingTime"
                id="driverDailyDrivingTime"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="DailyAverageSpeed" className="form-label">
                Daily Average Speed
              </label>
              <input
                type="text"
                name="DailyAverageSpeed"
                id="driverDailyAverageSpeed"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="DailyMaximumSpeed" className="form-label">
                Daily Maximum Speed
              </label>
              <input
                type="text"
                name="DailyMaximumSpeed"
                id="driverDailyMaximumSpeed"
                className="form-control"
              />
            </fieldset>
            <h5>Total Report</h5>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="TotalDrivingTime" className="form-label">
                Total Driving Time
              </label>
              <input
                type="text"
                name="TotalDrivingTime"
                id="driverTotalDrivingTime"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="TotalAverageSpeed" className="form-label">
                Total Average Speed
              </label>
              <input
                type="text"
                name="TotalAverageSpeed"
                id="driverTotalAverageSpeed"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="TotalMaximumSpeed" className="form-label">
                Total Maximum Speed
              </label>
              <input
                type="text"
                name="TotalMaximumSpeed"
                id="driverTotalMaximumSpeed"
                className="form-control"
              />
            </fieldset>
          </div>
          <div className="col-4">
            <h5>Vehicle Details</h5>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverVehicleName" className="form-label">
                Vehicle Name
              </label>
              <input
                type="text"
                name="driverVehicleName"
                id="driverVehicleName"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverBRTANo" className="form-label">
                BRTA Number
              </label>
              <input
                type="text"
                name="driverBRTANo"
                id="driverBRTANo"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverBRTAIssue" className="form-label">
                BRTA Issue Date
              </label>
              <input
                type="text"
                name="driverBRTAIssue"
                id="driverBRTAIssue"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverBRTAExpiary" className="form-label">
                BRTA Expiary Date
              </label>
              <input
                type="text"
                name="driverBRTAExpiary"
                id="driverBRTAExpiary"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverEngineNo" className="form-label">
                Engine Number
              </label>
              <input
                type="text"
                name="driverEngineNo"
                id="driverEngineNo"
                className="form-control"
              />
            </fieldset>
            <fieldset className="form-control d-flex gap-2 align-items-center ">
              <label htmlFor="driverEngineType" className="form-label">
                Engine Type
              </label>
              <input
                type="text"
                name="driverEngineType"
                id="driverEngineType"
                className="form-control"
              />
            </fieldset>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewDriver;
