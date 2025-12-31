import React from "react";

const StatCard = ({ title, value, subtitle }) => {
  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", minWidth: 180 }}>
      <div style={{ fontSize: 12, color: "#6b7280" }}>{title}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{value}</div>
      {subtitle && <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>{subtitle}</div>}
    </div>
  );
};

export default StatCard;
