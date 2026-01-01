import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
 
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);
 
function HelperEarnings() {
  /* 📈 Line Chart – Monthly Trend */
  const monthlyTrend = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Earnings (₹)",
        data: [4500, 6200, 7100, 8900, 10400, 12000],
        borderColor: "#198754",
        backgroundColor: "rgba(25, 135, 84, 0.2)",
        tension: 0.4,
      },
    ],
  };
 
  /* 📊 Bar Chart – This Month vs Last Month */
  const comparisonData = {
    labels: ["Last Month", "This Month"],
    datasets: [
      {
        label: "Earnings (₹)",
        data: [13450, 20890],
        backgroundColor: ["#0d6efd", "#198754"],
      },
    ],
  };
 
  /* 🟢 Doughnut – Earnings by Service */
  const serviceData = {
    labels: ["Cleaning", "Cooking"],
    datasets: [
      {
        data: [14500, 10390],
        backgroundColor: ["#ffc107", "#0dcaf0"],
      },
    ],
  };
 
  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="mb-4">
        <h3 className="fw-bold">Earnings Analytics</h3>
        <p className="text-muted">
          Track your income and performance in Indian Rupees
        </p>
      </div>
 
      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4">
            <p className="text-muted mb-1">Total Earnings</p>
            <h3 className="fw-bold">₹38,450</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4">
            <p className="text-muted mb-1">This Month</p>
            <h3 className="fw-bold text-success">₹20,890</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4">
            <p className="text-muted mb-1">Last Month</p>
            <h3 className="fw-bold">₹13,450</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm border-0 p-4">
            <p className="text-muted mb-1">Pending Payout</p>
            <h3 className="fw-bold text-warning">₹4,110</h3>
          </div>
        </div>
      </div>
 
      {/* Charts Section */}
      <div className="row g-4">
        {/* Line Chart */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 p-4">
            <h6 className="fw-semibold mb-3">📈 Monthly Earnings Trend</h6>
            <Line data={monthlyTrend} />
          </div>
        </div>
 
        {/* Bar Chart */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 p-4">
            <h6 className="fw-semibold mb-3">
              📊 This Month vs Last Month
            </h6>
            <Bar data={comparisonData} />
          </div>
        </div>
 
       
      </div>
    </div>
  );
}
 
export default HelperEarnings;