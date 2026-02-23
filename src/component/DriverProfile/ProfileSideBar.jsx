/* eslint-disable react/prop-types */
import Data from "./Data";

const ProfileSideBar = ({ driver }) => {
  const {
    name,
    age,
    gender,
    rating,
    contactNumber,
    email,
    dob,
    photo,
    nationality,
    licenseNo,
    licenseType,
    licenseIssueDate,
    licenseExpiaryDate,
  } = driver;
  return (
    <div className="profile-sidebar">
      <div className="profile-photo">
        <img src={photo} alt="" />
      </div>
      <h5 className="driverName">{name}</h5>
      <div className="row-line">
        <Data title={"Age"} data={age} />
        <Data title={"Gender"} data={gender} />
        <Data title={"Rating"} data={rating} />
      </div>
      <Data title={"Contact Number"} data={contactNumber} />
      <Data title={"Email Address"} data={email} />
      <h5>License Details</h5>
      <Data title={"License Number"} data={licenseNo} />
      <Data title={"License Type"} data={licenseType} />
      <Data title={"Date of Birth"} data={dob} />
      <Data
        title={"Nationality"}
        data={nationality.country}
        imgSrc={nationality.flagURL}
      />
      <Data title={"Issue Date"} data={licenseIssueDate} />
      <Data title={"Expiary Date"} data={licenseExpiaryDate} />
    </div>
  );
};

export default ProfileSideBar;
