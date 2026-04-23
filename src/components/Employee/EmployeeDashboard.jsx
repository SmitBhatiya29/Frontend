import { useState, useEffect } from "react";
import axios from "axios";

function EmployeeDashboard() {
  const [userProfile, setUserProfile] = useState(null);
  const [leaveStats, setLeaveStats] = useState([]);
  const [pendingLeave, setPendingLeave] = useState([]);

  useEffect(() => {
    const getUserName = () => {
      const storedProfile = localStorage.getItem("userProfile");
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }
    };
    getUserName();
    const fetchLeaveStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:8080/api/leave-balance/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setLeaveStats(res.data);
        console.log("Leave Stats", res.data);
      } catch (err) {
        console.error("Error ", err.message);
      }
    };
    fetchLeaveStats();

    const fetchPrendingLeave = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:8080/api/employee/leave-request",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setPendingLeave(res.data);
        console.log("Pending Leave", res.data);
      } catch (err) {
        console.error("Error ", err.message);
      }
    };
    fetchPrendingLeave();
  }, []);

  const formatLeaveType = (type) => {
    if (!type) return "";
    return type
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  const sickLeaveInfo = leaveStats.find(
    (l) => l.leaveType === "SICK_LEAVE",
  ) || { totalAllocated: 0, usedLeaves: 0 };
  const earnedLeaveInfo = leaveStats.find(
    (l) => l.leaveType === "EARNED_LEAVE",
  ) || { totalAllocated: 0, usedLeaves: 0 };

  const sickLeaveRemaining =
    sickLeaveInfo.totalAllocated - sickLeaveInfo.usedLeaves;
  const earnedLeaveRemaining =
    earnedLeaveInfo.totalAllocated - earnedLeaveInfo.usedLeaves;

  const pendingRequestsCount = pendingLeave.filter(
    (leave) => leave.status === "PENDING",
  ).length;

  return (
    <div>
      <div className="container-fluid">
        <h4>Welcome Back {userProfile?.firstName || "Employee"}...!</h4>

        <div className="row mt-3 text-center shadow-sm border bg-secondary bg-opacity-10 ">
          {/* Earned Leave Card */}
          <div className="col-sm-3">
            <div className="card m-2">
              <div className="card-body ">
                <h2>{earnedLeaveRemaining} days</h2>
                <h3 className="fs-5 fw-bold mb-0 ">Earned Leave Left</h3>
                <p className="text-muted mb-0">
                  Used: {earnedLeaveInfo.usedLeaves} /{" "}
                  {earnedLeaveInfo.totalAllocated}
                </p>
              </div>
            </div>
          </div>

          <div className="col-sm-3">
            <div className="card m-2">
              <div className="card-body">
                <h2>{sickLeaveRemaining} days</h2>
                <h3 className="fs-5 fw-bold mb-0"> Sick Leave</h3>
                <p className="text-muted mb-0">
                  Used: {sickLeaveInfo.usedLeaves} /{" "}
                  {sickLeaveInfo.totalAllocated}
                </p>
              </div>
            </div>
          </div>

          <div className="col-sm-3">
            <div className="card m-2">
              <div className="card-body">
                <h2>{pendingRequestsCount}</h2>
                <h3 className="fs-5 fw-bold mb-0">Pending Requests</h3>
                <p className="text-muted mb-0">Awaiting manager approval</p>
              </div>
            </div>
          </div>

          <div className="col-sm-3">
            <div className="card m-2">
              <div className="card-body">
                <h2>30 April 2026</h2>
                <h3 className="fs-5 fw-bold mb-0">Next PayDate</h3>
                <p className="text-muted mb-0">22 Days away</p>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-md-6 ">
            <div className="card shadow-sm">
              <div className="card-header">
                <h3>Recent Leave Requests</h3>
              </div>
              <div className="card-body">
                <table className="table ">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Dates</th>
                      <th>No of Days</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingLeave.map((leave, index) => (
                      <tr key={index}>
                        <td>{leave.leaveType} </td>
                        <td>
                          {leave.fromDate} to {leave.toDate}
                        </td>
                        <td>{leave.numofDays}</td>
                        <td className="badge bg-warning mt-1">
                          {leave.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-header">
                <h3>Leave Balance Overview</h3>
              </div>
              <div className="card-body">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Leave Type</th>
                      <th>Remaining</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveStats.length > 0 ? (
                      leaveStats.map((leave, index) => {
                        const remaining =
                          leave.totalAllocated - leave.usedLeaves;
                        return (
                          <tr key={index}>
                            <td>{formatLeaveType(leave.leaveType)}</td>
                            <td>
                              {remaining} / {leave.totalAllocated} remaining
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="2" className="text-center text-muted">
                          Loading leave balances...
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
