import React, { useMemo } from "react";

const LineChart = ({ labels = [], data = [], width = 500, height = 160, color = "#4f46e5" }) => {
  const padding = 12;

  const { pathD, points } = useMemo(() => {
    if (!data || data.length === 0) return { pathD: "", points: [] };
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max === min ? 1 : max - min;
    const stepX = (width - padding * 2) / Math.max(1, data.length - 1);

    const pts = data.map((v, i) => {
      const x = padding + i * stepX;
      const y = padding + (height - padding * 2) * (1 - (v - min) / range);
      return [x, y];
    });

    const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" ");
    return { pathD: d, points: pts };
  }, [data, width, height]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <rect x="0" y="0" width={width} height={height} fill="#fff" rx="6" />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3} fill={color} />
      ))}
    </svg>
  );
};

export default LineChart;
