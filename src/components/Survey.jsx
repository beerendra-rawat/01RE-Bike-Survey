import { useState } from "react";
import "../styles/Survey.css";

export default function RoyalEnfieldSurvey() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bikeModel: "",
    ridingExperience: "",
    purchasePlan: "",
    feedback: "",
  });

  const [modalOpen, setModalOpen] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setModalOpen(true); // Show popup
  };

  return (
    <div className="survey-container">
      <h2 className="survey-title">Royal Enfield Ownership Survey</h2>
      <p className="survey-subtitle">
        Help us understand your riding style and experience better.
      </p>

      <form className="survey-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Full Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <select
          name="bikeModel"
          required
          value={formData.bikeModel}
          onChange={handleChange}
        >
          <option value="">Select Your Royal Enfield Model</option>
          <option value="Classic 350">Classic 350</option>
          <option value="Bullet 350">Bullet 350</option>
          <option value="Hunter 350">Hunter 350</option>
          <option value="Himalayan 450">Himalayan 450</option>
          <option value="Interceptor 650">Interceptor 650</option>
        </select>

        <select
          name="ridingExperience"
          required
          value={formData.ridingExperience}
          onChange={handleChange}
        >
          <option value="">Riding Experience</option>
          <option value="Beginner">Beginner (0-1 year)</option>
          <option value="Intermediate">Intermediate (1-3 years)</option>
          <option value="Expert">Expert (3+ years)</option>
        </select>

        <select
          name="purchasePlan"
          required
          value={formData.purchasePlan}
          onChange={handleChange}
        >
          <option value="">Are you planning to buy a new RE bike?</option>
          <option value="Yes">Yes, within 3 months</option>
          <option value="Maybe">Maybe in future</option>
          <option value="No">Not now</option>
        </select>

        <textarea
          name="feedback"
          placeholder="Your feedback or expectations"
          rows="4"
          required
          value={formData.feedback}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="submit-btn">
          Submit Survey
        </button>
      </form>

      {/* Success Popup */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>🎉 Survey Completed!</h3>
            <p>Thank you for your valuable feedback.</p>

            <button
              className="close-btn"
              onClick={() => {
                setModalOpen(false); // Close popup
                setFormData({
                  name: "",
                  email: "",
                  bikeModel: "",
                  ridingExperience: "",
                  purchasePlan: "",
                  feedback: "",
                }); // Reset form to empty
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
