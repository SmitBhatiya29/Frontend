import { useState, useEffect } from "react";
import axios from "axios";
function ApproveTimeSheet() {
  const [leaveReq, setLeaveReq] = useState([]);
  const [errMsg, setErrMsg] = useState(undefined);

  const getLeaveReqApi = "http://localhost:8080/api/timesheets/pending";
  useEffect(() => {
    const token = localStorage.getItem("token");
    const getLeaveReq = async () => {
      console.log("Api called");
      try {
        const response = await axios.get(getLeaveReqApi, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLeaveReq(response.data);
        console.log("response is " + leaveReq);
        console.log(leaveReq[0]);
      } catch (err) {
        setErrMsg(err.message + "Somthing Is Wrong Manger ......!");
        console.log(errMsg);
      }
    };
    getLeaveReq();
  }, []);

  const handleApprove = async (timesheetId) => {
    const token = localStorage.getItem('token');

    try{
      await axios.put(`http://localhost:8080/api/timesheets/status/${timesheetId}`,
        {
          requestStatus : "APPROVED"
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLeaveReq((preReq) => 
        preReq.filter((req) => req.id !== timesheetId)
    );
    alert("TimeSheet APPROVED successfully!");
    
    }catch(err){
      console.error("Error approving timesheet:", err);
      alert("Failed to approve timesheet.");
    }
  }
  return (
    <div className="container-flud  px-4 pb-4">
      <div className="row mb-2 bg-light">
        <h3>Approve TimeSheet Request</h3>
        <p className="text-muted">Review and action your team's requests</p>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="row">
            <h4>Leave Request ({leaveReq.length})</h4>
          </div>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Hours Worked</th>
                <th>Project</th>
                <th>Description</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaveReq.map((l, index) => (
                <tr key={index}>
                  <td>{l.firstName} {l.lastName}</td>
                  <td>{l.workDate}</td>
                  <td>{l.hoursWorked}</td>
                  <td>{l.project}</td>
                  <td>{l.Description}</td>
                  <td>{l.role}</td>
                  <td className="badge bg-warning mt-2">{l.status}</td>
                  <td>
                    <div className="">
                      <button className="btn btn-primary me-3"
                      onClick={() => handleApprove(l.timesheetId)}>Approve</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default ApproveTimeSheet;