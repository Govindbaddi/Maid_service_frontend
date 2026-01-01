const FilterBar = () => {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h6 className="mb-3 text-success">
          <i className="bi bi-funnel me-2"></i>Filter Bookings
        </h6>
 
        <div className="row g-3">
          <div className="col-md-4">
            <select className="form-select">
              <option>All Bookings (6)</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>
 
          <div className="col-md-4">
            <select className="form-select">
              <option>All Services</option>
              <option>Cleaning</option>
              <option>Cooking</option>
              <option>Child Care</option>
            </select>
          </div>
 
          <div className="col-md-4">
            <select className="form-select">
              <option>Date: Newest First</option>
              <option>Date: Oldest First</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default FilterBar;