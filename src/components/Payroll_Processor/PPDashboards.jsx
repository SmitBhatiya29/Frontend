import React, { useState, useEffect } from "react";

function PPDashboard() {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const storedProfile = localStorage.getItem("userProfile");
    if (storedProfile) {
      setUserProfile(JSON.parse(storedProfile));
    }
  }, []);

  // Format current date
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Determine greeting based on time
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  // Mock Data for the tables
  const payrollStatusSteps = [
    { id: 1, step: "Calculate Draft", status: "Completed", badgeClass: "bg-success" },
    { id: 2, step: "HR Verification", status: "Completed", badgeClass: "bg-success" },
    { id: 3, step: "Process Payment", status: "In Progress", badgeClass: "bg-primary" },
    { id: 4, step: "Pay Stubs Ready", status: "Pending", badgeClass: "bg-secondary" },
  ];

  const recentPayStubs = [
    { id: 1, month: "March 2026", netPay: "$4,190", status: "PAID" },
    { id: 2, month: "February 2026", netPay: "$4,190", status: "PAID" },
    { id: 3, month: "January 2026", netPay: "$4,190", status: "PAID" },
  ];

  return (
    <div className="container-fluid px-4 py-3">
      {/* Header Section */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark mb-1">
          {greeting}, {userProfile ? userProfile.firstName : "Marcus"}! 👋
        </h2>
        <p className="text-muted mb-0">{currentDate}</p>
      </div>

      {/* Summary Cards Row */}
      <div className="row mb-4 g-3">
        {/* Card 1 */}
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body d-flex align-items-center">
              <div
                className="bg-primary bg-opacity-10 rounded d-flex align-items-center justify-content-center me-3"
                style={{ width: "60px", height: "60px", fontSize: "24px" }}
              >
                💰
              </div>
              <div>
                <h4 className="fw-bold mb-0">April 2026</h4>
                <div className="text-dark fw-semibold" style={{ fontSize: "0.9rem" }}>Active Payroll Cycle</div>
                <small className="text-muted">Current month</small>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body d-flex align-items-center">
              <div
                className="bg-info bg-opacity-10 rounded d-flex align-items-center justify-content-center me-3"
                style={{ width: "60px", height: "60px", fontSize: "24px" }}
              >
                👥
              </div>
              <div>
                <h4 className="fw-bold mb-0">6</h4>
                <div className="text-dark fw-semibold" style={{ fontSize: "0.9rem" }}>Employees on Payroll</div>
                <small className="text-muted">All departments</small>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body d-flex align-items-center">
              <div
                className="bg-success bg-opacity-10 rounded d-flex align-items-center justify-content-center me-3"
                style={{ width: "60px", height: "60px", fontSize: "24px" }}
              >
                📊
              </div>
              <div>
                <h4 className="fw-bold mb-0">$38,200</h4>
                <div className="text-dark fw-semibold" style={{ fontSize: "0.9rem" }}>Total Payroll Cost</div>
                <small className="text-muted">Estimated for April</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area: Tables */}
      <div className="row g-4">
        {/* Payroll Status (Converted to Table) */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Payroll Status — April 2026</h5>
              <div className="table-responsive">
                <table className="table table-borderless align-middle">
                  <thead className="text-muted" style={{ fontSize: "0.85rem" }}>
                    <tr>
                      <th scope="col">STEP</th>
                      <th scope="col">DESCRIPTION</th>
                      <th scope="col">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payrollStatusSteps.map((item) => (
                      <tr key={item.id} className="border-bottom">
                        <td>
                          <span className={`badge rounded-circle p-2 ${item.badgeClass}`} style={{ width: "28px", height: "28px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                            {item.status === "Completed" ? "✓" : item.id}
                          </span>
                        </td>
                        <td className="fw-semibold text-dark">{item.step}</td>
                        <td>
                          <span className={`badge ${item.badgeClass} bg-opacity-25 text-dark border-0`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Pay Stubs */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Recent Pay Stubs</h5>
              <div className="table-responsive">
                <table className="table table-borderless align-middle">
                  <thead className="text-muted" style={{ fontSize: "0.85rem", backgroundColor: "#f8f9fa" }}>
                    <tr>
                      <th scope="col" className="py-3 px-3 rounded-start">MONTH</th>
                      <th scope="col" className="py-3">NET PAY</th>
                      <th scope="col" className="py-3 rounded-end">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentPayStubs.map((stub) => (
                      <tr key={stub.id} className="border-bottom">
                        <td className="py-3 px-3 fw-semibold text-dark">{stub.month}</td>
                        <td className="py-3 text-dark">{stub.netPay}</td>
                        <td className="py-3">
                          <span className="badge bg-success bg-opacity-25 text-success px-3 py-2 rounded-pill">
                            {stub.status}
                          </span>
                        </td>
                      </tr>
                    ))}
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

export default PPDashboard;