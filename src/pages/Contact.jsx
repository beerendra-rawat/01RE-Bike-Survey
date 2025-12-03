import ContactMap from "../components/ContactMap";
import '../styles/Contact.css'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
export default function Contact() {

  return (
    <div className="contact-info-section">   {/* NEW wrapper div */}

      <h2 className="contact-info-title">Contact Information</h2> {/* Optional heading */}

      <div className="contact-info-wrapper">

        <div className="contact-info-box">
          <FaPhoneAlt className="contact-icon" />
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-info-box">
          <FaEnvelope className="contact-icon" />
          <h3>Email</h3>
          <p>support@royalenfield.com</p>
        </div>

        <div className="contact-info-box">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Location</h3>
          <p>Chennai, India</p>
        </div>

      </div>

      <ContactMap />
    </div>
  );
}

