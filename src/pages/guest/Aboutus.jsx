
import "./Aboutus.css";

const Aboutus = () => {
  return (
    <section className="about" id="aboutt">
      <div className="about-content">
        <h2>About HomeBuddy</h2>

        <p>
          HomeBuddy is an online platform that helps you book trusted maids for
          everyday household needs like cooking, cleaning, pet care, baby
          sitting, and car washing.
        </p>

        <p>
          All helpers are verified by the admin using government-approved
          documents to ensure safety and trust.
        </p>
      </div>

      <div className="about-image">
        <img src="/Images/m2.png" alt="Home services illustration" />
      </div>
    </section>
  );
};

export default Aboutus;
