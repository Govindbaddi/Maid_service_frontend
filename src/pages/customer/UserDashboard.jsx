import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardData } from "../../services/customer/dashboard";
import SkeletonCard from "./SkeletonCard";
import DashboardCard from "./DashboardCard";
import Wallet from "./Wallet_new";
import Notifications from "./Notifications";



// const getGreeting = () => {
//   const hour = new Date().getHours();
//   if (hour < 12) return "Good Morning";
//   if (hour < 17) return "Good Afternoon";
//   if (hour < 21) return "Good Evening";
//   return "Good Night";
// };

const UserDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    getDashboardData()
      .then((res) => setData(res))
      .finally(() => setLoading(false));
  }, []);
  

  return (
    <div className="container-fluid">

     
      {loading && (
        <div className="row">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      
      {!loading && data && (
        <>
         
          <div className="row mb-4">
            <DashboardCard
              title="Total Bookings"
              value={data.totalBookings}
              icon="bi-calendar-check"
              
            />
          
            <DashboardCard
              title="Upcoming Services"
              value={data.upcoming}
              icon="bi-clock"
              
            />
            <DashboardCard
              title="Completed Services"
              value={data.completed}
              icon="bi-check-circle"
               
            />
            <DashboardCard
              title="Wallet Balance"
              value={`₹${data.wallet}`}
              icon="bi-wallet2"
              
            />
          </div>
          

<div className="card shadow-sm mb-4">
  <div className="card-body">
    <h5 className="mb-3">Quick Actions</h5>

    <div className="row g-3 justify-content-center">
      <QuickAction
        icon="bi-plus-circle"
        text="Book Service"
        link="/user/services"
      />
      <QuickAction
        icon="bi-calendar2-check"
        text="My Bookings"
        link="/user/bookings"
      />
      <QuickAction
        icon="bi-credit-card"
        text="Payments"
        link="/user/payments"
      />
      <QuickAction
        icon="bi-person"
        text="Profile"
        link="/user/profile"
      />

     
      <QuickAction
        icon="bi-telephone-fill"
        text="Emergency"
        link="tel:112"
        isExternal
      />

      
      <QuickAction
        icon="bi-chat-dots"
        text="Messages"
        link="/user/messages"
      />
    </div>
  </div>
</div>


 
          
         
          <div className="row mb-4">
            <div className="col-md-8 mb-3 mb-md-0">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="mb-4">About My Application</h5>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="d-flex align-items-start mb-3">
                        <i className="bi bi-house-check fs-3 text-primary me-3"></i>
                        <div>
                          <h6 className="fw-semibold mb-1">Home Services</h6>
                          <p className="text-muted small mb-0">
                            Book professional cleaning, cooking, pet care, and more services for your home.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-start mb-3">
                        <i className="bi bi-calendar-check fs-3 text-success me-3"></i>
                        <div>
                          <h6 className="fw-semibold mb-1">Easy Booking</h6>
                          <p className="text-muted small mb-0">
                            Schedule services at your convenience. Track all your bookings in one place.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-start mb-3">
                        <i className="bi bi-shield-check fs-3 text-info me-3"></i>
                        <div>
                          <h6 className="fw-semibold mb-1">Verified Helpers</h6>
                          <p className="text-muted small mb-0">
                            All service providers are verified and background-checked for your safety.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-start mb-3">
                        <i className="bi bi-wallet2 fs-3 text-warning me-3"></i>
                        <div>
                          <h6 className="fw-semibold mb-1">Secure Payments</h6>
                          <p className="text-muted small mb-0">
                            Pay securely through multiple payment options. Manage your wallet balance easily.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-top">
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <h6 className="fw-semibold mb-1">Need Help?</h6>
                        <p className="text-muted small mb-0">
                          Contact our support team for any assistance
                        </p>
                      </div>
                      <a href="tel:+911234567890" className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-telephone me-2"></i>
                        Call Support
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <Wallet amount={data.wallet} />
              <div className="mt-3">
                <Notifications />
              </div>
            </div>
          </div>

       
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">Recent Bookings</h5>

              {data.recentBookings?.length ? (
                <table className="table align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentBookings.map((b, i) => (
                      <tr key={i}>
                        <td>{b.service}</td>
                        <td>{b.date}</td>
                        <td>
                          <span
                            className={`badge ${
                              b.status === "Upcoming"
                                ? "bg-warning"
                                : "bg-success"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-muted mb-0">
                  No recent bookings found.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};



const StatBox = ({ label, value }) => (
  <div className="border rounded px-3 py-2 text-center bg-light">
    <small className="text-muted d-block">{label}</small>
    <strong>{value}</strong>
  </div>
);



const QuickAction = ({ icon, text, link, isExternal }) => {
  const content = (
    <div className="card h-100 shadow-sm text-center p-3 quick-action-card">
      <i className={`bi ${icon} fs-3 text-primary mb-2`}></i>
      <div className="fw-semibold">{text}</div>
    </div>
  );

  
  if (isExternal) {
    return (
      <div className="col-6 col-md-2">
        <a href={link} className="text-decoration-none">
          {content}
        </a>
      </div>
    );
  }

  return (
    <div className="col-6 col-md-2">
      <Link to={link} className="text-decoration-none text-dark">
        {content}
      </Link>
    </div>
  );
};


export default UserDashboard;
