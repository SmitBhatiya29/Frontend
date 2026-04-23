import axios from "axios";
import EmployeeTopNavbar from "./EmployeeTopNavbar";

import { useState ,useEffect } from "react";
function TimeSheet() {
  const [newTimeSheetBtn, setnewTimeSheetBtn] = useState(false);

  const [date, setDate] = useState(undefined);
  const [hoursWorked, setHoursWorked] = useState(undefined);
  const [project, setProject] = useState(undefined);
  const [description, setDescription] = useState(undefined);

  const [timeSheet, setTimeSheet] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(true);

  const [errMsg, setErrMsg] = useState("");
  
  const getTimeSheetApi = "http://localhost:8080/api/employee/time-sheet";
  useEffect(() => {
    const getTimeSheet = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(getTimeSheetApi, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTimeSheet(res.data);
      } catch (err) {
        setErrMsg(err.message);
        console.error(err.message);
      }
    };
    getTimeSheet();
  }, [refreshTrigger]);
  const submitTimeSheet = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      await axios.post(
        "http://localhost:8080/api/timesheets/submit",
        {
          workDate: date,
          hoursWorked: hoursWorked,
          project: project,
          Description: description,
        },
        config,
      );

      alert("Timesheet submitted successfully!");

      setnewTimeSheetBtn(false);
      setDate("");
      setHoursWorked("");
      setProject("");
      setDescription("");

      
      setRefreshTrigger(!refreshTrigger);
    } catch (err) {
      console.log(err);
      alert("Error submitting timesheet!");
    }
  };
  return (
    <div>
      <div className="m-2 ">
        <div className="row">
          <h2>Daily Timesheet</h2>
          <p>Log and track your Monthly work hours</p>
        </div>

        <div className="mb-2">
          <button
            className="btn btn-primary"
            onClick={() => setnewTimeSheetBtn(true)}
          >
            + Log Hours
          </button>
        </div>

        {newTimeSheetBtn && (
          <div className="card  border-info mb-2">
            <div className="card-header">
              <span className="card-title">Log Time Entry</span>
            </div>
            <div className="card-body ">
              <form className="form " onSubmit={submitTimeSheet}>
                <label className="form-lable">Work Month End Date :</label>
                <input
                  type="date"
                  className="form-control mb-2"
                  onChange={(e) => setDate(e.target.value)}
                />

                <label className="form-lable">hoursWorked :</label>
                <input
                  type="number"
                  className="form-control mb-3"
                  onChange={(e) => setHoursWorked(e.target.value)}
                />

                <label className="form-lable">Project :</label>
                <input
                  type="text"
                  className="form-control mb-3"
                  onChange={(e) => setProject(e.target.value)}
                />

                <label className="form-lable">Description :</label>
                <input
                  type="text"
                  className="form-control mb-3"
                  onChange={(e) => setDescription(e.target.value)}
                />

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary ">
                    Submit TimeSheet
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setnewTimeSheetBtn(false)}
                  >
                    {" "}
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="card">
          <div className="p-2 text-center">
            <h3>Timesheet History</h3>
          </div>
          <div className="card-header">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Project</th>
                  <th>Description</th>
                  <th>Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {timeSheet.map((t, index) => (
                  <tr key={index}>
                    <td>{t.workDate}</td>
                   
                    <td>{t.project}</td>
                    <td>{t.Description}</td>
                     <td>{t.hoursWorked}</td>
                    <td>{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export default TimeSheet;
