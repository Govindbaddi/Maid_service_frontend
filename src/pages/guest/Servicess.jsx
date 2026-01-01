import {
  FaUtensils,
  FaBroom,
  FaCar,
  FaPaw,
  FaBaby
} from "react-icons/fa";
import "./Servicess.css";

const Servicess = () => {
  return (
    <section className="services" id="Servicess">
      <h2>Our Services</h2>

      <div className="services-list">
        <div className="service">
          <FaUtensils className="service-icon" />
          <p>Cooking</p>
        </div>

        <div className="service">
          <FaBroom className="service-icon" />
          <p>Cleaning</p>
        </div>

        <div className="service">
          <FaCar className="service-icon" />
          <p>Car Wash</p>
        </div>

        <div className="service">
          <FaPaw className="service-icon" />
          <p>Pet Care</p>
        </div>

        <div className="service">
          <FaBaby className="service-icon" />
          <p>Baby Sitting</p>
        </div>
      </div>
    </section>
  );
};

export default Servicess;
