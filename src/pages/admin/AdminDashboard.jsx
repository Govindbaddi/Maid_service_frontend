import React, { useMemo } from "react";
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
} from "recharts";
import "./AdminLayout.css";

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

// Static mock data (used for now instead of external JSON)
const staticUsers = [
  { id: "2", name: "siddu123" },
  { id: "3", name: "chintu" },
  { id: "4", name: "cheri" },
  { id: "fc30", name: "chandu" },
];

const staticMaids = [
  { id: "1", name: "chandu23" },
  { id: "2", name: "nivi12" },
  { id: "3", name: "james21" },
  { id: "2c8a", name: "sai" },
  { id: "bbb0", name: "cheri" },
];

const staticBookings = [
  { id: "b1", userId: "2", maidId: "1", date: "2025-10-01", amount: 1200, status: "completed" },
  { id: "b2", userId: "3", maidId: "2", date: "2025-10-15", amount: 800, status: "completed" },
  { id: "b3", userId: "4", maidId: "3", date: "2025-11-05", amount: 600, status: "cancelled" },
  { id: "b4", userId: "fc30", maidId: "2c8a", date: "2025-11-20", amount: 700, status: "completed" },
  { id: "b5", userId: "2", maidId: "bbb0", date: "2025-12-03", amount: 980, status: "completed" },
  { id: "b6", userId: "3", maidId: "1", date: "2025-12-10", amount: 1100, status: "completed" },
  { id: "b7", userId: "4", maidId: "3", date: "2025-12-18", amount: 650, status: "pending" },
];

const AdminDashboard = () => {
  const users = staticUsers;
  const maids = staticMaids;
  const bookings = staticBookings;

  const totalUsers = users.length;
  const totalMaids = maids.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((s, b) => s + Number(b.amount || 0), 0);

  const monthly = useMemo(() => groupByMonth(bookings), [bookings]);

  // Build chart data for last 6 months (zero-filled)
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
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } catch (e) {
      return iso;
    }
  };

  const statusColor = (s) => {
    if (s === "completed") return "#059669";
    if (s === "pending") return "#d97706";
    if (s === "cancelled") return "#ef4444";
    return "#6b7280";
  };

  return (
    <div style={{ padding: 18 }}>
      <h2 style={{ margin: 0, marginBottom: 12 }}>Admin Dashboard</h2>

      <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
        <StatCard title="Total Users" value={totalUsers} />
        <StatCard title="Total Maids" value={totalMaids} />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} />
        <StatCard title="Total Bookings" value={totalBookings} />
      </div>

      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 1px 6px rgba(0,0,0,0.06)", minWidth: 360, flex: 1 }}>
          <div style={{ fontSize: 14, color: "#374151", marginBottom: 8 }}>Booking Trend</div>
          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bookings" stroke="#06b6d4" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 1px 6px rgba(0,0,0,0.06)", minWidth: 360, flex: 1 }}>
          <div style={{ fontSize: 14, color: "#374151", marginBottom: 8 }}>Revenue Trend</div>
          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 320, background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ fontSize: 14, color: "#374151" }}>Latest Bookings</div>
            <a href="#" style={{ fontSize: 12, color: "#2563eb", textDecoration: "none" }}>View all</a>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {latestBookings.length === 0 && <div style={{ padding: 12, color: "#6b7280" }}>No bookings yet</div>}
            {latestBookings.map((b) => (
              <div key={b.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: 10, borderRadius: 8, border: "1px solid #eef2f7" }}>
                <div style={{ width: 44, height: 44, borderRadius: 44, background: "#eef2ff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#1e293b" }}>
                  {String(findUser(b.userId)).slice(0, 1).toUpperCase()}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "#0f172a" }}>{findUser(b.userId)}</div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>{findMaid(b.maidId)} • {formatDate(b.date)}</div>
                </div>

                <div style={{ textAlign: "right", minWidth: 110 }}>
                  <div style={{ fontWeight: 800, color: "#0f172a" }}>{formatCurrency(b.amount)}</div>
                  <div style={{ marginTop: 6, display: "inline-block", padding: "4px 8px", borderRadius: 9999, fontSize: 12, color: "#fff", background: statusColor(b.status) }}>{b.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;


// import React, { useMemo } from "react";
// import StatCard from "./StatCard";
// import {
//   LineChart, Line, BarChart, Bar,
//   XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
// } from "recharts";

// const staticUsers = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
// const staticMaids = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }];
// const staticBookings = [
//   { date: "2025-10-01", amount: 1200 },
//   { date: "2025-11-15", amount: 800 },
//   { date: "2025-12-10", amount: 4030 },
// ];

// const AdminDashboard = () => {
//   const totalUsers = staticUsers.length;
//   const totalMaids = staticMaids.length;
//   const totalBookings = staticBookings.length;
//   const totalRevenue = staticBookings.reduce((s, b) => s + b.amount, 0);

//   const chartData = useMemo(() => [
//     { name: "Oct", bookings: 2, revenue: 1200 },
//     { name: "Nov", bookings: 2, revenue: 800 },
//     { name: "Dec", bookings: 3, revenue: 4030 }
//   ], []);

//   return (
//     <>
//       <h2>Admin Dashboard</h2>

//       <div className="d-flex gap-3 flex-wrap mb-4">
//         <StatCard title="Total Users" value={totalUsers} />
//         <StatCard title="Total Maids" value={totalMaids} />
//         <StatCard title="Total Revenue" value={`₹${totalRevenue}`} />
//         <StatCard title="Total Bookings" value={totalBookings} />
//       </div>

//       <div className="row">
//         <div className="col-md-6 mb-3">
//           <div className="p-3 bg-white rounded shadow-sm">
//             <h6>Booking Trend</h6>
//             <ResponsiveContainer width="100%" height={200}>
//               <LineChart data={chartData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line dataKey="bookings" stroke="#06b6d4" />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="col-md-6 mb-3">
//           <div className="p-3 bg-white rounded shadow-sm">
//             <h6>Revenue Trend</h6>
//             <ResponsiveContainer width="100%" height={200}>
//               <BarChart data={chartData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="revenue" fill="#10b981" />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AdminDashboard;
