import { useState, useEffect } from "react";
import axios from "axios";
function ApproveLeave() {
  const [leaveReq, setLeaveReq] = useState([]);
  const [errMsg, setErrMsg] = useState(undefined);

  const getLeaveReqApi = "http://localhost:8080/api/manager/get-leave-req";
  const updateLeaveStatusApi = "http://localhost:8080/api/manager/update-leave-status";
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

  const handleStatusUpdate = async (leaveId, newStatus, noOfDays) => {
    const token = localStorage.getItem("token");
    
    try {
      await axios.put(
        updateLeaveStatusApi,
        {
          leaveReqId: leaveId,
          status: newStatus,
          noOdDays: noOfDays 
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeaveReq((prevReqs) => 
        prevReqs.filter((req) => req.id !== leaveId && req.leaveReqId !== leaveId)
      );
      
      alert(`Leave request ${newStatus.toLowerCase()} successfully!`);
    } catch (err) {
      console.error("Error updating leave status:", err);
      alert("Failed to update leave status.");
    }
  };
  return (
    <div className="container-flud  px-4 pb-4">
      <div className="row mb-2 bg-light">
        <h3>Approve Leave Request</h3>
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
                <th>Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>No of Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaveReq.map((l, index) => (
                <tr key={index}>
                  <td>{l.employeeName}</td>
                  <td>{l.leaveType}</td>
                  <td>{l.fromDate}</td>
                  <td>{l.toDate}</td>
                  <td>{l.numofDays}</td>
                  <td>{l.details}</td>
                  <td className="badge bg-warning mt-2">{l.status}</td>
                  <td>
                    {l.status?.toUpperCase() === "PENDING" ? (
                      <div>
                        <button 
                          className="btn btn-primary me-3" 
                          onClick={() => handleStatusUpdate(l.id || l.leaveReqId, "APPROVED", l.numofDays)}
                        >
                          Approve
                        </button>
                        <button 
                          className="btn btn-danger"
                          onClick={() => handleStatusUpdate(l.id || l.leaveReqId, "REJECTED", l.numofDays)}
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted fw-bold">-</span>
                    )}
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
export default ApproveLeave;
