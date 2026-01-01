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
          <div className="step-number">1</div>
          <p>Register<br />as Customer</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card green">
          <div className="step-number">2</div>
          <p>Select<br />Service</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card pink">
          <div className="step-number">3</div>
          <p>Select Maid<br />& Pay</p>
        </div>

        <span className="arrow">→</span>

        <div className="how-card cyan">
          <div className="step-number">4</div>
          <p>Helper Accepts<br />& Arrives</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
