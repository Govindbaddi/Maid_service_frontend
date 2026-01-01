import "./DashboardCard.css";

const DashboardCard = ({ title, value = 0, icon }) => {
  return (
    <div className="col-xl-3 col-md-6 col-sm-12 mb-3">
      <div className="card shadow-sm border-0 h-100 dashboard-card">
        <div className="card-body d-flex align-items-center gap-3">

         
          <div className="icon-circle bg-primary text-white">
            <i className={`bi ${icon} fs-4`}></i>
          </div>

         
          <div>
            <p className="dashboard-card-title mb-1 small">{title}</p>
            <h4 className="fw-bold mb-0 dashboard-card-value">{value}</h4>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
