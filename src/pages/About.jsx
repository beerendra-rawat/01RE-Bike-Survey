import "../styles/About.css";

export default function About() {
  return (
    <div className="about-container">

      {/* Banner Image */}
      <div className="about-banner">
        <img 
          src="/c.jpg"   // correct public folder path
          alt="Royal Enfield"
        />
        <div className="banner-overlay">
          <h1>Royal Enfield</h1>
          <p>Made Like a Gun. Since 1901.</p>
        </div>
      </div>

      {/* ====== Half Text + Half Image Section ====== */}
      <section className="legacy-section">

        {/* LEFT: Text */}
        <div className="legacy-text">
          <h2>Our Legacy</h2>
          <p>
            Royal Enfield, founded in 1901, is the world’s oldest motorcycle brand 
            in continuous production. Known for its iconic thump, timeless design, 
            and unmatched ride feel, Royal Enfield motorcycles have earned love 
            across the globe.
          </p>

          <p>
            From the evergreen Bullet to the adventure-ready Himalayan, Royal Enfield 
            inspires riders to explore, travel, and experience pure motorcycling. 
            With a heritage of military service and rugged performance, it stands 
            as a symbol of strength, style, and freedom.
          </p>
        </div>

        {/* RIGHT: Image */}
        <div className="legacy-img-box">
          <img src="/d.jpg" alt="Royal Enfield Legacy" />
        </div>

      </section>


    </div>
  );
}
