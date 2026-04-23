import EmployeeTopNavbar from "./EmployeeTopNavbar";

function PayStub() {
  return (
    <div>
    
      <div className="m-1">
        <div className="p-2 mb-2">
          <h2>My Pay Stubs</h2>
          <p className="text-muted">
            View your salary statements and download pay slips
          </p>
        </div>

        <div className="card">
          <div className="text-center">
            <h3>Pay Slip History</h3>
          </div>

          <table className="table  table-hover">
            <thead className="thead-light">
              <tr className="table-active">
                <th>Month</th>
                <th>Gross Pay</th>
                <th>Tax Deduction</th>
                <th>Insurance</th>
                <th>PF</th>
                <th>Net Pay</th>
                <th>Paid On</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>March 2026</td>
                <td>$6,000</td>
                <td>-$1,200</td>
                <td>-$250</td>
                <td>-$360</td>
                <td>$4,190</td>
                <td>2026-03-31</td>
                <td>PAID</td>
              </tr>
              <tr>
                <td>March 2026</td>
                <td>$6,000</td>
                <td>-$1,200</td>
                <td>-$250</td>
                <td>-$360</td>
                <td>$4,190</td>
                <td>2026-03-31</td>
                <td>PAID</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export default PayStub;
