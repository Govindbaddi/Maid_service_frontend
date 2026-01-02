import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
 
const Payments = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
 
  // Data coming from CleaningPlans
  const { amount = 0, serviceName = "Service Booking" } = state || {};
 
  const [paymentStatus, setPaymentStatus] = useState(null); // null | success | failed
  const [transactions] = useState([
    {
      transactionId: "TXN123456789",
      paymentMethod: "UPI",
      paymentStatus: "FAILED",
      paidAmount: 1500.0,
      paidAt: "2026-01-01T14:30:00",
      userId: 2,
      bookingId: 1,
    },
    {
      transactionId: "TXN987654321",
      paymentMethod: "Card",
      paymentStatus: "SUCCESS",
      paidAmount: 3200.0,
      paidAt: "2025-12-28T09:15:00",
      userId: 2,
      bookingId: 3,
    },
  ]);

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleString();
    } catch (e) {
      return iso;
    }
  };
 
  /* ================= Load Razorpay ================= */
  useEffect(() => {
    if (window.Razorpay) return;
 
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
 
    return () => {
      document.body.removeChild(script);
    };
  }, []);
 
  /* ================= Open Razorpay ================= */
  const openRazorpay = () => {
    if (!window.Razorpay) {
      setPaymentStatus("failed");
      return;
    }
 
    const options = {
      key: "rzp_test_B9S8hmIWzP4YGf", // TEST KEY (frontend only)
      amount: amount * 100,
      currency: "INR",
      name: "Home Services",
      description: serviceName,
 
      handler: function (response) {
        console.log("Payment Success:", response.razorpay_payment_id);
        setPaymentStatus("success");
      },
 
      modal: {
        ondismiss: function () {
          setPaymentStatus("failed");
        },
      },
 
      prefill: {
        name: "Test User",
        contact: "9000000000",
      },
 
      theme: {
        color: "#0d6efd",
      },
    };
 
    const rzp = new window.Razorpay(options);
 
    rzp.on("payment.failed", function () {
      setPaymentStatus("failed");
    });
 
    rzp.open();
  };
 
  return (
    <div className="container py-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: 450 }}>
 
        {/* ================= PAYMENT UI ================= */}
        {paymentStatus === null && (
          <>
            <h4 className="fw-bold mb-3 text-center">Payment</h4>
 
            <p className="text-center">
              <strong>Amount:</strong> ₹ {amount}
            </p>
 
            <button
              className="btn btn-primary btn-lg w-100 mt-3"
              onClick={openRazorpay}
            >
              Pay Now
            </button>
 
            <button
              className="btn btn-outline-secondary w-100 mt-2"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </>
        )}
 
        {/* ================= SUCCESS ================= */}
        {paymentStatus === "success" && (
          <div className="text-center">
            <h3 className="text-success">✅ Payment Successful</h3>
            <p className="mt-2">Your booking is confirmed.</p>
 
            <button
              className="btn btn-success mt-3"
              onClick={() => navigate("/", { replace: true })}
            >
              Go Home
            </button>
          </div>
        )}
 
        {/* ================= FAILED ================= */}
        {paymentStatus === "failed" && (
          <div className="text-center">
            <h3 className="text-danger">❌ Payment Failed</h3>
            <p>Please try again.</p>
 
            <button
              className="btn btn-primary mt-3"
              onClick={() => setPaymentStatus(null)}
            >
              Retry Payment
            </button>
          </div>
        )}
      </div>
      {/* ================= TRANSACTION HISTORY ================= */}
      <div className="container my-4">
        <div className="card shadow-sm p-3">
          <h5 className="mb-3">Transaction History</h5>
          {transactions && transactions.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-sm align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Transaction ID</th>
                    <th>Method</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Booking</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.transactionId}>
                      <td className="text-monospace">{t.transactionId}</td>
                      <td>{t.paymentMethod}</td>
                      <td>₹ {t.paidAmount}</td>
                      <td>
                        <span className={`badge bg-${
                          t.paymentStatus === "SUCCESS" ? "success" : t.paymentStatus === "FAILED" ? "danger" : "warning"
                        }`}>{t.paymentStatus}</span>
                      </td>
                      <td>{formatDate(t.paidAt)}</td>
                      <td>{t.bookingId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted mb-0">No transactions yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
 
export default Payments;