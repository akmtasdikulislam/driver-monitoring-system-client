import { useEffect, useState } from "react";
import MiniTableRow from "./MiniTableRow";
import NoDataFound from "./NoDataFound";

/* eslint-disable react/prop-types */
const MiniTable = ({ title, records }) => {
  const [totalRecords, setTotalRecords] = useState(0);
  const [isRecordsLoaded, setIsRecordsLoaded] = useState(false);
  useEffect(() => {
    if (records) {
      setIsRecordsLoaded(true);
      setTotalRecords(
        records.length.toLocaleString("en-US", {
          minimumIntegerDigits: 2,
          useGrouping: false,
        })
      );
    }
  }, []);
  return (
    <div className="mini-table">
      <div className="row-line">
        <h6>{title}</h6>
        <div className="count">{totalRecords}</div>
      </div>
      {!isRecordsLoaded ? (
        <NoDataFound />
      ) : (
        <table cellSpacing="0">
          <thead>
            <tr>
              <th>Time</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {records.length !== 0 ? (
              records.map((record) => (
                <MiniTableRow
                  key={Math.random() * 99}
                  data1={Object.values(record)[0]}
                  data2={Object.values(record)[1]}
                />
              ))
            ) : (
              <h1>Loading</h1>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MiniTable;
