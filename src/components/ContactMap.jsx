import "../styles/ContactMap.css";

export default function ContactMap() {
  return (
    <div className="map-container">
      <iframe
        title="Royal Enfield Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.573035796879!2d80.20193577491896!3d13.00149758730133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5260eb7f67e9b1%3A0xa98abf75e264926e!2sRoyal%20Enfield%20Head%20Office!5e0!3m2!1sen!2sin!4v1700000000000"
        loading="lazy"
      ></iframe>
    </div>
  );
}
