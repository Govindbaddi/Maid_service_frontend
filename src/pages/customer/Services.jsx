// import { useEffect, useState } from "react";
// import { listMaid as getServices } from "../../services/MaidServices";

// const Services = () => {
//   const [services, setServices] = useState([]);

// //   useEffect(() => {
// //     api.get("/services").then(res => setServices(res.data));
// //   }, []);
//         useEffect(() => {
//         getServices().then(setServices);
//         }, []);


//   const bookService = (id) => {
//     // api.post(`/bookings/${id}`).then(() => {
//         //  alert("Service booked successfully");
//         // });
//         alert(`Service ${id} booked successfully (mock)`);
     
    
  // };

//   return (
//     <div className="row">
//     <h3>Services</h3>
//       {services.map(service => (
//         <div className="col-md-4 mb-4" key={service.id}>
//           <div className="card p-3 shadow">
//             <h5>{service.name}</h5>
//             <p>₹ {service.price}</p>
//             <button
//               className="btn btn-primary"
//               onClick={() => bookService(service.id)}
//             >
//               Book Now
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Services;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Services.css";
 
const CleaningPlans = () => {
  const navigate = useNavigate();
 
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [selectedMaid, setSelectedMaid] = useState(null);
  const [step, setStep] = useState("maids");
 
  const [bookingDetails, setBookingDetails] = useState({
    date: "",
    timeSlot: "",
    quantity: 1,
    address: "",
    pincode: "",
    amount: 0,
    paymentMethod: "Online",
  });
 
  /* ================= TIME SLOTS ================= */
  const timeSlots = Array.from({ length: 6 }, (_, i) => {
    const start = i * 4;
    const end = i * 4 + 4;
    const format = (h) => `${h % 12 || 12}:00 ${h >= 12 ? "PM" : "AM"}`;
    return `${format(start)} - ${format(end)}`;
  });
 
  /* ================= DESCRIPTION ================= */
  const getMaidDescription = (exp) => {
    if (exp <= 2) return "Beginner with good basic service skills.";
    if (exp <= 4) return "Experienced maid with reliable service quality.";
    return "Highly experienced professional with excellent service.";
  };
 
  /* ================= MAID DATA ================= */
  const maidsData = {
    "House Clean": [
      {
        name: "Savitri",
        phone: "9037387941",
        experience: 2,
        rating: "⭐ 4.6",
        image: "/images/serviceImpl/cleaning-1.jpg",
        basePrice: 499,
      },
      {
        name: "Sandhya",
        phone: "6390976665",
        experience: 5,
        rating: "⭐ 4.7",
        image: "/images/serviceImpl/cleaning-2.jpg",
        basePrice: 680,
      },
      { name: "Ramya", phone: "6307389375", experience: 2, rating: "⭐ 4.3", image: "/images/serviceImpl/cooking-9.jpg", basePrice: 699 },  
      { name: "Gayathri", phone: "9027369827", experience: 3, rating: "⭐ 4.2", image: "/images/serviceImpl/cooking-1.jpg", basePrice: 799 },
      { name: "Manisha", phone: "9122658903", experience: 4, rating: "⭐ 4.4", image: "/images/serviceImpl/cooking-2.jpg", basePrice: 850 },
    ],
    "Pet Care": [
      { name: "Maneesha", phone: "9063790061", experience: 2, rating: "⭐ 4.3", image: "/images/serviceImpl/petcare-1.jpg", basePrice: 690 },
      { name: "Pavani", phone: "7678667340", experience: 6, rating: "⭐ 4.5", image: "/images/serviceImpl/petcare-3.jpg", basePrice: 800 },
      { name: "Ramya", phone: "9022222222", experience: 5, rating: "⭐ 4.5", image: "/images/serviceImpl/petcare-4.jpg", basePrice: 700 },
      { name: "Kiran", phone: "8736376630", experience: 4, rating: "⭐ 4.4", image: "/images/serviceImpl/petcare-5.jpg", basePrice: 650 },
      { name: "Suresh", phone: "7257373790", experience: 2, rating: "⭐ 4.2", image: "/images/serviceImpl/petcare-6.jpg", basePrice: 700 },
    ],
    "House Clean": [
      { name: "Savitri", phone: "9037387941", experience: 2, rating: "⭐ 4.6", image: "/images/serviceImpl/cleaning-1.jpg", basePrice: 499 },
      { name: "sandhya", phone: "6390976665", experience: 5, rating: "⭐ 4.7", image: "/images/serviceImpl/cleaning-2.jpg", basePrice: 680 },
      { name: "sameera", phone: "8735908234", experience: 2, rating: "⭐ 4.5", image: "/images/serviceImpl/cleaning-3.jpg", basePrice: 550 },
      { name: "Ramesh", phone: "7330648638", experience: 3, rating: "⭐ 4.2", image: "/images/serviceImpl/cleaning-4.jpg", basePrice: 580 },
      { name: "Sathya", phone: "7283538635", experience: 2, rating: "⭐ 4.1", image: "/images/serviceImpl/cleaning-5.jpg", basePrice: 550 },
    ],
    "Car Services": [
      { name: "Sireesha", phone: "9074879731", experience: 2, rating: "⭐ 4.3", image: "/images/serviceImpl/carservice-1.jpg", basePrice: 600 },
      { name: "Chandu", phone: "6284947490", experience: 4, rating: "⭐ 3.2", image: "/images/serviceImpl/carservice-2.jpg", basePrice: 800 },
      { name: "Ravi", phone: "9397397397", experience: 3, rating: "⭐ 3.5", image: "/images/serviceImpl/carservice-3.jpg", basePrice: 680 },
      { name: "Govind", phone: "7363638380", experience: 2, rating: "⭐ 3.0", image: "/images/serviceImpl/carservice-4.jpg", basePrice: 750 },
      { name: "Naveen", phone: "9063874944", experience: 3, rating: "⭐ 4.5", image: "/images/serviceImpl/carservice-5.jpg", basePrice: 800 },
    ],
    "Baby Care": [
      { name: "Priya", phone: "9055555551", experience: 3, rating: "⭐ 4.7", image: "/images/serviceImpl/babycare-1.jpg", basePrice: 600 },
      { name: "Divya", phone: "8637768378", experience: 2, rating: "⭐ 4.8", image: "/images/serviceImpl/babycare-2.jpg", basePrice: 650 },
      { name: "Dinesh", phone: "6537464890", experience: 5, rating: "⭐ 4.7", image: "/images/serviceImpl/babycare-3.jpg", basePrice: 650 },
      { name: "Siva", phone: "8489948452", experience: 4, rating: "⭐ 4.8", image: "/images/serviceImpl/babycare-4.jpg", basePrice: 650 },
      { name: "Rohini", phone: "8363648866", experience: 6, rating: "⭐ 4.8", image: "/images/serviceImpl/babycare-6.jpg", basePrice: 750 },
    ],
    "Elder Care": [
      { name: "Anitha", phone: "9063896324", experience: 3, rating: "⭐ 4.7", image: "/images/serviceImpl/eldercare-1.jpg", basePrice: 600 },
      { name: "Niveditha", phone: "8684906244", experience: 2, rating: "⭐ 4.8", image: "/images/serviceImpl/eldercare-2.jpg", basePrice: 650 },
      { name: "Gopi", phone: "8684906244", experience: 6, rating: "⭐ 3.8", image: "/images/serviceImpl/eldercare-3.jpg", basePrice: 650 },
      { name: "Rashmika", phone: "8684906244", experience: 4, rating: "⭐ 4.8", image: "/images/serviceImpl/eldercare-4.jpg", basePrice: 650 },
      { name: "Aswini", phone: "8684906244", experience: 5, rating: "⭐ 5.2", image: "/images/serviceImpl/eldercare-5.jpg", basePrice: 750 },
    ],
 
  };
 
  const services = [
    { name: "House Clean", img: "/images/houseclean.jpg" },
    { name: "Pet Care", img: "/images/petcare.jpg" },
    { name: "House Clean", img: "/images/houseclean.jpg" },
    { name: "Car Services", img: "/images/carservice.jpg" },
    { name: "Baby Care", img: "/images/motherfeed.jpg" },
    { name: "Elder Care", img: "/images/eldercare.jpg" },
  ];
 
  /* ================= HANDLERS ================= */
  const handleBookNow = (service) => {
    setSelectedService(service);
    setSelectedMaid(null);
    setStep("maids");
    setBookingDetails({
      date: "",
      timeSlot: "",
      quantity: 1,
      address: "",
      pincode: "",
      amount: 0,
      paymentMethod: "Online",
    });
    setShowModal(true);
  };
 
  const handleSelectMaid = (maid) => {
    const price = maid.basePrice + maid.experience * 100;
    setSelectedMaid({ ...maid, price });
    setBookingDetails((prev) => ({
      ...prev,
      amount: price * prev.quantity,
    }));
    setStep("details");
  };
 
  const handleQuantityChange = (qty) => {
    setBookingDetails((prev) => ({
      ...prev,
      quantity: qty,
      amount: selectedMaid.price * qty,
    }));
  };
 
  return (
    <>
      {/* ================= SERVICES ================= */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <div className="row g-4">
          {services.map((service, i) => (
            <div className="col-md-4" key={i}>
              <div className="card service-card text-center">
                <img src={service.img} className="service-img" />
                <div className="card-body">
                  <h5>{service.name}</h5>
                </div>
                <button
                  className="btn btn-info"
                  onClick={() => handleBookNow(service.name)}
                >
                  Book Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ================= MODAL ================= */}
      {showModal && (
        <>
          <div className="modal fade show d-block">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {step === "maids"
                      ? `Available Maids for ${selectedService}`
                      : "Booking Details"}
                  </h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  />
                </div>
 
                <div className="modal-body">
                  {/* ===== MAIDS ===== */}
                  {step === "maids" &&
                    maidsData[selectedService].map((maid, i) => (
                      <div
                        key={i}
                        className="d-flex align-items-center border rounded p-3 mb-3"
                      >
                        <img src={maid.image} className="maid-img" />
                        <div className="ms-3 flex-grow-1">
                          <h6>{maid.name}</h6>
                          <small>
                            {maid.experience} yrs | {maid.rating}
                          </small>
                          <div className="text-muted">
                            {getMaidDescription(maid.experience)}
                          </div>
                          <div>📞 {maid.phone}</div>
                        </div>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleSelectMaid(maid)}
                        >
                          Select
                        </button>
                      </div>
                    ))}
 
                  {/* ===== DETAILS ===== */}
                  {step === "details" && (
                    <div className="booking-box">
                      {/* DATE */}
                      <input
                        type="date"
                        className="form-control mb-3"
                        min={new Date().toISOString().split("T")[0]}
                        value={bookingDetails.date}
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            date: e.target.value,
                          })
                        }
                      />
 
                      {/* TIME SLOT */}
                      <select
                        className="form-select mb-3"
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            timeSlot: e.target.value,
                          })
                        }
                      >
                        <option>Select Time Slot</option>
                        {timeSlots.map((t, i) => (
                          <option key={i}>{t}</option>
                        ))}
                      </select>
 
                      {/* QUANTITY */}
                      <select
                        className="form-select mb-3"
                        value={bookingDetails.quantity}
                        onChange={(e) =>
                          handleQuantityChange(Number(e.target.value))
                        }
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((q) => (
                          <option key={q}>{q}</option>
                        ))}
                      </select>
 
                      {/* ADDRESS */}
                      <textarea
                        className="form-control mb-3"
                        rows="3"
                        placeholder="Enter complete address"
                        value={bookingDetails.address}
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            address: e.target.value,
                          })
                        }
                      />
 
                      {/* PIN CODE */}
                      <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Pincode"
                        maxLength="6"
                        value={bookingDetails.pincode}
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            pincode: e.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
 
                      {/* PAYMENT METHOD */}
                      <select
                        className="form-select mb-3"
                        value={bookingDetails.paymentMethod}
                        onChange={(e) =>
                          setBookingDetails({
                            ...bookingDetails,
                            paymentMethod: e.target.value,
                          })
                        }
                      >
                        <option value="Online">Online Payment</option>
                        <option value="Cash">Cash</option>
                      </select>
 
                      {/* TOTAL */}
                      <div className="total-box d-flex justify-content-between">
                        <strong>Total</strong>
                        <strong>₹ {bookingDetails.amount}</strong>
                      </div>
 
                      {/* PAY NOW */}
                      <button
                        className="btn btn-primary w-100 mt-4"
                        onClick={() => {
                          if (bookingDetails.paymentMethod === "Cash") {
                            setShowModal(false);
                          } else {
                            navigate("/payments", {
                              state: {
                                amount: bookingDetails.amount,
                                service: selectedService,
                                maid: selectedMaid.name,
                                date: bookingDetails.date,
                                timeSlot: bookingDetails.timeSlot,
                                address: bookingDetails.address,
                                pincode: bookingDetails.pincode,
                              },
                            });
                          }
                        }}
                      >
                        Pay Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};
 
export default CleaningPlans;

