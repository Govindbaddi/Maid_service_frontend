const Wallet = ({ amount }) => (
  <div className="card wallet-card shadow-sm mb-4">
    <div className="card-body text-center">
      <h5 className="mb-1">Wallet Balance</h5>
      <small className="text-muted">Available balance</small>

      <h2 className="text-success fw-bold mt-3">
        ₹{amount}
      </h2>

      <button
        className="btn btn-primary mt-3 rounded-pill px-4"
        disabled
        title="Wallet top-up will be available soon"
      >
        Add Money (Coming Soon)
      </button>
    </div>
  </div>
);

export default Wallet;
