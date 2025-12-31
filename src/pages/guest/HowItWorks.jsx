import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <section className="how-wrapper" id="how">
      <div className="how-header">
        <h2>Simple Booking Process</h2>
        <p>
          Enjoy the convenience of using our easy to use platform.
          Follow the steps and a helper will arrive in no time.
        </p>
      </div>

      <div className="how-steps">
        <div className="how-card blue">
          <p>Register<br />as Customer</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card green">
          <p>Select<br />Service</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card pink">
          <p>Select Maid<br />& Pay</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card cyan">
          <p>Helper Accepts<br />& Arrives</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
