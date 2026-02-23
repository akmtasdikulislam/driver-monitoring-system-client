import ContentHeader from "../ContentHeader/ContentHeader";
import SideBar from "../DriverProfile/SideBar";
import DriverListTable from "./DriverListTable";

const DriverList = () => {
  return (
    <div className="w-100 h-100 d-flex driver-list-page">
      <SideBar />
      <div className="w-100 h-100 d-flex flex-column ">
        <ContentHeader title={"All Drivers List"} />
        <DriverListTable />
      </div>
    </div>
  );
};

export default DriverList;
