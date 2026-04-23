import React, { useState, useEffect } from "react";
import axios from "axios";

function PayrollPolicies() {
  const [policies, setPolicies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    minSalary: "",
    maxSalary: "",
    taxPercentage: "",
    hraPercentage: "",
    standardDeduction: "",
  });

  // Fetch all policies
  const fetchPolicies = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/payroll-policies/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPolicies(response.data);
    } catch (error) {
      console.error("Error fetching policies:", error);
      alert("Policies load karne me error aayi!");
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  // Handle Form Inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit New Policy
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:8080/api/payroll-policies/add", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      alert("New Payroll Policy Add Ho Gayi!");
      setShowForm(false); // form hide kardo
      setFormData({
        minSalary: "",
        maxSalary: "",
        taxPercentage: "",
        hraPercentage: "",
        standardDeduction: "",
      });
      fetchPolicies(); 
    } catch (error) {
      console.error("Error adding policy:", error);
      alert("Policy add karne me error aayi!");
    }
  };

 
  

  return (
    <div className="container-fluid mt-2">
    
      <div >
        <h2>Payroll Policies</h2>
        <p className="text-muted">Manage Payroll Policies of Your Company</p>
        <button 
          className="btn btn-primary fw-bold mt-2 mb-2" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "+ Add New Policy"}
        </button>
      </div>

     
      {showForm && (
        <div className="card mb-4 bg-light">
          <div className="card-body">
            <h3 className="card-title mb-4">Add Rule</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Min Salary (Yearly)</label>
                <input 
                  type="number" 
                  step="any" 
                  name="minSalary" 
                  className="form-control"
                  value={formData.minSalary} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Max Salary (Yearly)</label>
                <input 
                  type="number" 
                  step="any" 
                  name="maxSalary" 
                  className="form-control"
                  value={formData.maxSalary} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Tax Percentage (%)</label>
                <input 
                  type="number" 
                  step="any" 
                  name="taxPercentage" 
                  className="form-control"
                  value={formData.taxPercentage} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">HRA Percentage (%)</label>
                <input 
                  type="number" 
                  step="any" 
                  name="hraPercentage" 
                  className="form-control"
                  value={formData.hraPercentage} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Standard Deduction</label>
                <input 
                  type="number" 
                  step="any" 
                  name="standardDeduction" 
                  className="form-control"
                  value={formData.standardDeduction} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mt-4">
                <button type="submit" className="btn btn-success me-2">Save Policy</button>
                <button type="button" className="btn btn-danger" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <br />
      
      <div className="table mt-1">
        <table className="table table-bordered  table-hover mt-2">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Min Salary</th>
              <th>Max Salary</th>
              <th>Tax (%)</th>
              <th>HRA (%)</th>
              <th>Standard Deduction</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {policies.length > 0 ? (
              policies.map((policy) => (
                <tr key={policy.id}>
                  <td>{policy.id}</td>
                  <td>₹{policy.minSalary}</td>
                  <td>₹{policy.maxSalary}</td>
                  <td>{policy.taxPercentage}%</td>
                  <td>{policy.hraPercentage}%</td>
                  <td>₹{policy.standardDeduction}</td>
                  <td>
                    <button className="btn btn-secondary btn me-2 fw-semibold px-3">Edit</button>
                    <button className="btn btn-danger">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4">No Payroll Policies Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PayrollPolicies;