const Row = (props) => {
  const { date, time, duration } = props.info;
  return (
    <tr>
      <td>{date}</td>
      <td>{time}</td>
      <td>{duration}</td>
    </tr>
  );
};

export default Row;
