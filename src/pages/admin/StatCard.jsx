import React from "react";

const StatCard = ({ title, value, subtitle, icon, trend, trendValue, color = "#3b82f6" }) => {
  return (
    <div className="admin-stat-card">
      <div className="stat-card-header">
        <div className="stat-icon" style={{ background: `${color}15`, color: color }}>
          {icon}
        </div>
        {trend && (
          <div className={`stat-trend ${trend}`}>
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      <div className="stat-card-content">
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
        {subtitle && <div className="stat-subtitle">{subtitle}</div>}
      </div>
    </div>
  );
};

export default StatCard;
