import { useState, useEffect } from "react";
import axios from "axios";

function Benefit() {
  const [benefits, setBenefits] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [benefitName, setBenefitName] = useState("");
  const [description, setDescription] = useState("");
  const [errMsg, setErrMsg] = useState(undefined);

  const getBenefitsApi = "http://localhost:8080/api/benefits/all";
  const addBenefitApi = "http://localhost:8080/api/benefits/add";

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 5;


  useEffect(() => {
    const token = localStorage.getItem("token");
    const getBenefits = async () => {
      try {
        
        const response = await axios.get(getBenefitsApi, {
          headers: { Authorization: `Bearer ${token}` },
          params: {
          page: currentPage,
          size: pageSize,
        },
        });
        setBenefits(response.data.data);
        setTotalPages(response.data.totalPages)
  
      } catch (err) {
        setErrMsg(err.message + " Something went wrong fetching benefits!");
        console.log(errMsg);
      }
    };
    getBenefits();
  }, []);

  const handleAddBenefit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    
    try {
      await axios.post(
        addBenefitApi,
        {
          benefitName: benefitName,
          description: description
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

     
      const newBenefit = { 
        id: benefits.length + 1, 
        benefitName, 
        description 
      };
      
      setBenefits([...benefits, newBenefit]);
      alert("Benefit added successfully!");
      setBenefitName("");
      setDescription("");
      setShowAddForm(false);
    } catch (err) {
      console.error("Error adding benefit:", err);
      alert("Failed to add benefit.");
    }
  };

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this?")) {
        setBenefits(benefits.filter((b) => b.id !== id));
    }
  };


  const handlePrevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (pageIndex) => {
    setCurrentPage(pageIndex);
  };

  return (
    <div className="container-fluid px-4 pb-4">
      <div className="row mb-2 bg-light">
        <h3>Manage Benefits</h3>
        <p className="text-muted">Add and view employee benefits</p>
      </div>
      <div className="mb-3">
        <button 
          className={showAddForm ? "btn btn-secondary" : "btn btn-primary"}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Cancel" : "Add Benefit"}
        </button>
      </div>

      {showAddForm && (
        <div className="card mb-4">
          <div className="card-header">
            <h4>Add New Benefit</h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleAddBenefit}>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Benefit Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter benefit name"
                    value={benefitName}
                    onChange={(e) => setBenefitName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Description</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-success">Save</button>
            </form>
          </div>
        </div>
      )}


      <div className="card">
        <div className="card-header">
          <div className="row">
            <h4>Benefits List ({benefits.length})</h4>
          </div>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Sr No.</th>
                <th>Benefit Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {benefits.map((b, index) => (
                <tr key={b.id || index}>
                  <td>{index + 1}</td>
                  <td>{b.benefitName}</td>
                  <td>{b.description}</td>
                  <td>
                    <button className="btn btn-primary me-3">
                      Update
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(b.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {benefits.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    No benefits found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {totalPages > 0 && (
          <div className="card-footer">
            <ul className="pagination justify-content-end mb-0">
              <li className={`page-item ${currentPage === 0 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={handlePrevPage}
                  disabled={currentPage === 0}
                >
                  Previous
                </button>
              </li>

              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${currentPage === index ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(index)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              <li className={`page-item ${currentPage === totalPages - 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages - 1}
                >
                  Next
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Benefit;