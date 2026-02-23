const Data = ({ title, data, imgSrc }) => {
  return (
    <div className="d-flex flex-column data-card">
      <p className="title">{title}</p>
      {imgSrc ? (
        <div className="d-flex flex-row gap-1 align-items-center ">
          <img src={imgSrc} alt="" />
          <p className="data">{data}</p>
        </div>
      ) : (
        <p className="data">{data}</p>
      )}
    </div>
  );
};

export default Data;
