import "./Notifications.css";

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      text: "Cleaning scheduled tomorrow",
      icon: "🧹",
      status: "Upcoming",
      badge: "bg-warning"
    },
    {
      id: 2,
      text: "Payment successful",
      icon: "💳",
      status: "Done",
      badge: "bg-success"
    },
    {
      id: 3,
      text: "Rate your last service",
      icon: "⭐",
      status: null,
      badge: null
    }
  ];

  const handleClick = (msg) => {
    alert(msg); // later → navigate / open modal / mark as read
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="mb-3">Notifications</h5>

        <ul className="list-group list-group-flush">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="list-group-item d-flex align-items-center gap-2 notification-item"
              style={{ cursor: "pointer" }}
              onClick={() => handleClick(n.text)}
            >
              <span>{n.icon}</span>
              <span className="flex-grow-1">{n.text}</span>

              {n.status && (
                <span className={`badge ${n.badge}`}>
                  {n.status}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Notifications;
