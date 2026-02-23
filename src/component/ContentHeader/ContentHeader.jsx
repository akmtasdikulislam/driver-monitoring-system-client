// eslint-disable-next-line react/prop-types, no-unused-vars
const ContentHeader = ({ title }) => {
  return (
    <div className="content-header">
      <h4>{title || "Driver Report"}</h4>
    </div>
  );
};

export default ContentHeader;
