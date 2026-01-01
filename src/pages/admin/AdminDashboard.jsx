import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import StatCard from "./StatCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  FaUsers,
  FaUserTie,
  FaRupeeSign,
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
} from "react-icons/fa";
import "./AdminDashboard.css";

const formatCurrency = (n) => {
  return "₹" + Number(n).toLocaleString();
};

const groupByMonth = (items) => {
  const map = new Map();
  items.forEach((b) => {
    const d = new Date(b.date + "T00:00:00");
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const prev = map.get(key) || { month: key, bookings: 0, revenue: 0 };
    prev.bookings += 1;
    prev.revenue += Number(b.amount || 0);
    map.set(key, prev);
  });
  return Array.from(map.values()).sort((a, b) => a.month.localeCompare(b.month));
};

const getLastNMonths = (n) => {
  const res = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    res.push(key);
  }
  return res;
};

const formatMonthLabel = (key) => {
  const [y, m] = key.split("-");
  const date = new Date(Number(y), Number(m) - 1, 1);
  return date.toLocaleString(undefined, { month: "short", year: "2-digit" });
};

// Enhanced mock data
const staticUsers = [
  { id: "2", name: "Rajesh Kumar", email: "rajesh@example.com", joined: "2024-01-15" },
  { id: "3", name: "Priya Sharma", email: "priya@example.com", joined: "2024-02-20" },
  { id: "4", name: "Amit Patel", email: "amit@example.com", joined: "2024-03-10" },
  { id: "fc30", name: "Sneha Reddy", email: "sneha@example.com", joined: "2024-04-05" },
  { id: "5", name: "Vikram Singh", email: "vikram@example.com", joined: "2024-05-12" },
  { id: "6", name: "Anjali Mehta", email: "anjali@example.com", joined: "2024-06-18" },
  { id: "7", name: "Rohit Verma", email: "rohit@example.com", joined: "2024-07-22" },
  { id: "8", name: "Kavita Nair", email: "kavita@example.com", joined: "2024-08-30" },
];

const staticMaids = [
  { id: "1", name: "Sunita Rao", email: "sunita@example.com", rating: 4.8, experience: 5 },
  { id: "2", name: "Lakshmi Devi", email: "lakshmi@example.com", rating: 4.9, experience: 7 },
  { id: "3", name: "Kamala Kumari", email: "kamala@example.com", rating: 4.7, experience: 3 },
  { id: "2c8a", name: "Geeta Sharma", email: "geeta@example.com", rating: 4.6, experience: 4 },
  { id: "bbb0", name: "Radha Patel", email: "radha@example.com", rating: 4.9, experience: 6 },
  { id: "9", name: "Meera Singh", email: "meera@example.com", rating: 4.8, experience: 5 },
  { id: "10", name: "Saroj Yadav", email: "saroj@example.com", rating: 4.5, experience: 2 },
];

const staticBookings = [
  { id: "b1", userId: "2", maidId: "1", date: "2025-10-01", amount: 1200, status: "completed", service: "House Cleaning" },
  { id: "b2", userId: "3", maidId: "2", date: "2025-10-15", amount: 800, status: "completed", service: "Cooking" },
  { id: "b3", userId: "4", maidId: "3", date: "2025-11-05", amount: 600, status: "cancelled", service: "Pet Care" },
  { id: "b4", userId: "fc30", maidId: "2c8a", date: "2025-11-20", amount: 700, status: "completed", service: "Baby Sitting" },
  { id: "b5", userId: "2", maidId: "bbb0", date: "2025-12-03", amount: 980, status: "completed", service: "House Cleaning" },
  { id: "b6", userId: "3", maidId: "1", date: "2025-12-10", amount: 1100, status: "completed", service: "Deep Cleaning" },
  { id: "b7", userId: "4", maidId: "3", date: "2025-12-18", amount: 650, status: "pending", service: "Cooking" },
  { id: "b8", userId: "5", maidId: "9", date: "2025-12-20", amount: 1200, status: "completed", service: "House Cleaning" },
  { id: "b9", userId: "6", maidId: "10", date: "2025-12-22", amount: 950, status: "completed", service: "Cooking" },
  { id: "b10", userId: "7", maidId: "2", date: "2025-12-25", amount: 800, status: "pending", service: "Baby Sitting" },
  { id: "b11", userId: "8", maidId: "bbb0", date: "2025-12-28", amount: 1100, status: "completed", service: "House Cleaning" },
  { id: "b12", userId: "2", maidId: "1", date: "2025-12-30", amount: 1200, status: "completed", service: "Deep Cleaning" },
];

const AdminDashboard = () => {
  const users = staticUsers;
  const maids = staticMaids;
  const bookings = staticBookings;

  // Calculate statistics
  const totalUsers = users.length;
  const totalMaids = maids.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((s, b) => s + Number(b.amount || 0), 0);
  const completedBookings = bookings.filter((b) => b.status === "completed").length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled").length;
  const completionRate = totalBookings > 0 ? ((completedBookings / totalBookings) * 100).toFixed(1) : 0;
  const averageRevenue = completedBookings > 0 ? Math.round(totalRevenue / completedBookings) : 0;

  const monthly = useMemo(() => groupByMonth(bookings), [bookings]);

  // Build chart data for last 6 months
  const chartData = useMemo(() => {
    const last6 = getLastNMonths(6);
    const mMap = new Map(monthly.map((m) => [m.month, m]));
    return last6.map((key) => {
      const existing = mMap.get(key) || { bookings: 0, revenue: 0 };
      return { month: key, label: formatMonthLabel(key), bookings: existing.bookings, revenue: existing.revenue };
    });
  }, [monthly]);

  const latestBookings = [...bookings].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  const findUser = (id) => users.find((u) => String(u.id) === String(id))?.name || id;
  const findMaid = (id) => maids.find((m) => String(m.id) === String(id))?.name || id;

  const formatDate = (iso) => {
    try {
      const d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    } catch (e) {
      return iso;
    }
  };

  const formatTimeAgo = (iso) => {
    try {
      const d = new Date(iso + "T00:00:00");
      const now = new Date();
      const diffDays = Math.floor((now - d) / (1000 * 60 * 60 * 24));
      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Yesterday";
      if (diffDays < 7) return `${diffDays} days ago`;
      return formatDate(iso);
    } catch (e) {
      return iso;
    }
  };

  const statusClass = (s) => {
    if (s === "completed") return "status-completed";
    if (s === "pending") return "status-pending";
    if (s === "cancelled") return "status-cancelled";
    return "";
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color, margin: 0 }}>
              {entry.name}: {entry.name === "Revenue" ? formatCurrency(entry.value) : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-dashboard-header">
        <div>
          <h1 className="admin-dashboard-title">Admin Dashboard</h1>
          <p className="admin-dashboard-subtitle">Welcome back! Here's what's happening with your business.</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="admin-stat-cards">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={<FaUsers />}
          subtitle="Registered customers"
          color="#3b82f6"
          trend="up"
          trendValue="+12%"
        />
        <StatCard
          title="Total Helpers"
          value={totalMaids}
          icon={<FaUserTie />}
          subtitle="Active service providers"
          color="#10b981"
          trend="up"
          trendValue="+8%"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={<FaRupeeSign />}
          subtitle={`Avg: ${formatCurrency(averageRevenue)} per booking`}
          color="#f59e0b"
          trend="up"
          trendValue="+23%"
        />
        <StatCard
          title="Total Bookings"
          value={totalBookings}
          icon={<FaCalendarCheck />}
          subtitle={`${completionRate}% completion rate`}
          color="#8b5cf6"
          trend="up"
          trendValue="+15%"
        />
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="quick-stat-item">
          <div className="quick-stat-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
            <FaCheckCircle />
          </div>
          <div className="quick-stat-content">
            <div className="quick-stat-label">Completed</div>
            <div className="quick-stat-value">{completedBookings}</div>
          </div>
        </div>
        <div className="quick-stat-item">
          <div className="quick-stat-icon" style={{ background: "#fef3c7", color: "#d97706" }}>
            <FaClock />
          </div>
          <div className="quick-stat-content">
            <div className="quick-stat-label">Pending</div>
            <div className="quick-stat-value">{pendingBookings}</div>
          </div>
        </div>
        <div className="quick-stat-item">
          <div className="quick-stat-icon" style={{ background: "#fee2e2", color: "#dc2626" }}>
            <FaTimesCircle />
          </div>
          <div className="quick-stat-content">
            <div className="quick-stat-label">Cancelled</div>
            <div className="quick-stat-value">{cancelledBookings}</div>
          </div>
        </div>
      </div>

      {/* Charts and Activities Grid */}
      <div className="dashboard-grid">
        {/* Booking Trend Chart */}
        <div className="chart-container grid-span-7">
          <div className="chart-header">
            <h3 className="chart-title">Booking Trends</h3>
            <div className="chart-actions">
              <button className="chart-action-btn">6M</button>
              <button className="chart-action-btn">1Y</button>
            </div>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#64748b" style={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  name="Bookings"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="chart-container grid-span-5">
          <div className="chart-header">
            <h3 className="chart-title">Revenue Overview</h3>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" stroke="#64748b" style={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="recent-activities grid-span-12">
          <div className="activities-header">
            <h3 className="activities-title">Recent Bookings</h3>
            <Link to="/admin/services-bookings" className="view-all-link">
              View all →
            </Link>
          </div>
          <div className="activities-list">
            {latestBookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <div className="empty-state-text">No bookings yet</div>
              </div>
            ) : (
              latestBookings.map((b) => (
                <div key={b.id} className="activity-item">
                  <div className="activity-avatar">
                    {String(findUser(b.userId)).slice(0, 1).toUpperCase()}
                  </div>
                  <div className="activity-content">
                    <div className="activity-user">{findUser(b.userId)}</div>
                    <div className="activity-details">
                      Service: {b.service || "House Cleaning"} • Provider: {findMaid(b.maidId)} • {formatDate(b.date)}
                    </div>
                    <div className="activity-date">{formatTimeAgo(b.date)}</div>
                  </div>
                  <div className="activity-amount">
                    <div className="activity-amount-value">{formatCurrency(b.amount)}</div>
                    <span className={`activity-status ${statusClass(b.status)}`}>{b.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
