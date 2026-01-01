import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

const BookingsChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
   
    // api.get("/user/bookings/chart").then(res => {
    //   setChartData(res.data);
    // });

    // FRONTEND MOCK DATA
    setChartData({
      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
      datasets: [
        {
          label: "Bookings",
          data: [2, 4, 3, 6, 5],
          borderColor: "#0d6efd",
          backgroundColor: "rgba(13,110,253,0.15)",
          tension: 0.4,
          fill: true
        }
      ]
    });
  }, []);

  if (!chartData) return null;

  return (
    <div className="card shadow-sm mb-4">
    <div className="card-body">
        <h5 className="mb-3">Bookings Over Time</h5>
        <div style={{ height: "300px" }}>
        <Line data={chartData} />
        </div>
    </div>
</div>
  );
};

export default BookingsChart;
