import './Table.css'
import Radio from "@mui/material/Radio";

function Table10Pers(props) {
  const activity = props.checkActivity
  // console.log(activity && activity[0]?.status,activity && activity[0]?.num_chaise,activity && activity[9]?.num_chaise)
    const chair = [
    "ch1",
    "ch2",
    "ch3",
    "ch4",
    "ch5",
    "ch6",
    "ch7",
    "ch8",
    "ch9",
    "ch10",
  ];
  return (
    <div className="group DG">
      {[
        chair.map((val, index) => (
          <div key={index} className={"chair " + val}>
            <Radio value={val} label="" color={activity && activity[index]?.status ? 'error' : 'success'} size='small' checked/>
          </div>
        )),
      ]}
      <div className="rectangleTable table table2">
        <p>{props.TableNumber}</p>
      </div>
    </div>
  );
}

export default Table10Pers