import "./Footerr.css";

const Footerr = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>HomeBuddy</h3>
          <p>
            Book trusted helpers for your everyday household needs easily and
            securely.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#Servicess">Services</a></li>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#aboutt">About Us</a></li>
          </ul>
        </div>
        <div  className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.678592786124!2d78.32918697472128!3d17.42720548346673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb939dc1aa5739%3A0xf842d6a903010dda!2sAja%20Consulting%20Services%20LLP!5e0!3m2!1sen!2sin!4v1767172595884!5m2!1sen!2sin"
          width="350px"
          height="250px"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
        </div>

        

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li>Cooking</li>
            <li>Cleaning</li>
            <li>Pet Care</li>
            <li>Baby Sitting</li>
            <li>Car Wash</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 HomeBuddy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footerr;
