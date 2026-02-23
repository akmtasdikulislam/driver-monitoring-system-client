import { AiOutlineFileUnknown } from "react-icons/ai";
const NoDataFound = () => {
  return (
    <div className="no-data-found d-flex flex-column align-items-center justify-content-center ">
      <AiOutlineFileUnknown className="icon" />
      <p>No Records Found</p>
    </div>
  );
};

export default NoDataFound;
