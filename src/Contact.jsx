const Contact = () => {
  return (
    <div className="ged-contact-page">
      {/* 1. Contact Hero Section (image_Screenshot 2025-12-23 195851.png) */}
      <section className="ged-contact-hero">
        <div className="ged-contact-container">
          <div className="ged-contact-badge">Get in Touch</div>
          <h1 className="ged-contact-title">
            We're Here to Help You <br />
            <span className="gold-text">Start Your Journey</span>
          </h1>
          <p className="ged-contact-subtitle">
            Have questions? Ready to enroll? Our admissions team is available to
            assist you every step of the way.
          </p>
        </div>
      </section>

      {/* 2. Contact Content Section */}
      <div className="ydp-mother">
        <div className="ydp-container">
      
        <div className="ydp-grid">
          {/* Left Column */}
          <div className="ydp-left">
            {/* Telegram Card */}
            <div className="ydp-card ydp-card-telegram">
              <div className="ydp-card-header">
                <span className="ydp-badge">Fastest Response</span>
              </div>
              <h3 className="ydp-card-title">Telegram Support</h3>
              <p className="ydp-card-text">
                Chat with our admissions team regarding enrollment and test
                dates.
              </p>
              <a
                href="https://t.me/YDP_Academy"
                target="_blank"
                rel="noreferrer"
                className="ydp-card-button"
              >
                Open Telegram
              </a>
            </div>

            {/* Map Card */}
            <div className="ydp-card ydp-card-map">
              <div className="ydp-map-frame">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d238.72133964569625!2d96.13067883923449!3d16.79947508880065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2smm!4v1769791895417!5m2!1sen!2smm"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
              <div className="ydp-map-info">
                <p className="ydp-map-name">YDP Campus Center</p>
                <p className="ydp-map-address">
                  123 Education Way, Suite 100, New York, NY 10001
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="ydp-right">
            <div className="ydp-faq-header">
              <div className="ydp-faq-line"></div>
              <h2 className="ydp-faq-title">Frequently Asked Questions</h2>
            </div>

            <div className="ydp-faq-list">
              {[
                {
                  question:
                    "What level of English proficiency is required for GED?",
                  answer:
                    "A minimum of Intermediate-level English proficiency is required to enroll in the GED program.",
                },
                {
                  question: "At what age can a student begin the GED test?",
                  answer:
                    "Students may begin at 16 years of age, provided that parental consent and signature are submitted.",
                },
                {
                  question:
                    "What if I am too young or don't meet English levels?",
                  answer:
                    "Such students may enroll in the Pre-GED program. This is ideal for those who haven't studied subjects like Physics and Chemistry yet.",
                },
                {
                  question: "Is an English Level Test required to enroll?",
                  answer:
                    "Yes. Students must pass the English Level Test in order to enroll in the Foundation Group Classes.",
                },
                {
                  question: "Entrance test for Intensive programs?",
                  answer:
                    "Yes. Depending on the specific subject(s) you wish to take, a subject-based entrance test is required to assess academic needs accurately.",
                },
                {
                  question: "How often are new Foundation classes opened?",
                  answer:
                    "New Foundation classes open once every two months, with options for day or evening sessions.",
                },
                {
                  question: "Are scholarships available?",
                  answer:
                    "Yes, scholarships are available, with priority given to returning students.",
                },
              ].map((item, index) => (
                <details key={index} className="ydp-faq-item">
                  <summary className="ydp-faq-question">
                    {index + 1}. {item.question}
                    <i className="fas fa-plus ydp-faq-icon"></i>
                  </summary>
                  <p className="ydp-faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Contact;
