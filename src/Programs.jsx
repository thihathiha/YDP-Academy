import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

function ProgramCard({ title, level, duration, description }) {
  const [expanded, setExpanded] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (el) setShowBtn(el.scrollHeight > el.clientHeight + 1);
  }, []);

  return (
    <div className="course-card">
      <div className="course-top">
        <span className="course-level">{level}</span>
        <span className="course-duration">{duration}</span>
      </div>

      <h3 className="course-title">{title}</h3>

      <p ref={textRef} className={`course-desc ${expanded ? "expanded" : ""}`}>
        {description}
      </p>

      {showBtn && (
        <button className="see-more" onClick={() => setExpanded(!expanded)}>
          {expanded ? "See less" : "See more"}
        </button>
      )}
    </div>
  );
}

const Programs = () => {
  // Scroll to top function for navigation links
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // State for the new tabs section - tracks which tab is active
  const [activeTab, setActiveTab] = useState("teacher-training");

  return (
    <div className="ged-programs-page">
      {/* ==================== PROGRAMS HERO/BANNER SECTION ==================== */}
      <section className="ged-contact-hero">
        <div className="ged-contact-container">
          <div className="ged-contact-badge">Our Programs</div>
          <h1 className="ged-contact-title">
            Comprehensive GED <br />
            <span className="gold-text">Preparation Program</span>
          </h1>
          <p className="ged-contact-subtitle">
            Our structured curriculum covers all four GED test subjects with
            flexible scheduling options to fit your lifestyle.
          </p>
        </div>
      </section>

      {/* ==================== TABS SECTION FOR PROGRAMS CATEGORIES ==================== */}
      <section className="tt-container">
        {/* Tabs Navigation */}
        <div className="tt-tabs-nav">
          <button
            className={`tt-tab-btn ${activeTab === "teacher-training" ? "active" : ""}`}
            onClick={() => setActiveTab("teacher-training")}
          >
            <span className="tt-icon"></span> Teacher Training
          </button>
          <button
            className={`tt-tab-btn ${activeTab === "online-courses" ? "active" : ""}`}
            onClick={() => setActiveTab("online-courses")}
          >
            <span className="tt-icon"></span> Online Courses
          </button>
          <button
            className={`tt-tab-btn ${activeTab === "campus-programs" ? "active" : ""}`}
            onClick={() => setActiveTab("campus-programs")}
          >
            <span className="tt-icon"></span> Campus Programs
          </button>
        </div>

        {/* Tabs Content Area */}
        <div className="tt-content-wrapper">
          {/* Tab 1: Teacher Training Programs */}
          <div
            id="teacher-training"
            className={`tt-tab-content ${activeTab === "teacher-training" ? "active" : ""}`}
          >
            <h2 className="tt-main-title">Teacher Training Programs</h2>
            <ProgramCard
              title="Pre-GED Teacher Training"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training for Pre-GED level focusing on Science, Mathematics, RLA (Reading, Language Arts), and Social Studies, including subject knowledge and teaching strategies."
            />

            <ProgramCard
              title="GED Teacher Training"
              level="YDP Programs"
              duration="2 Months"
              description="Professional training for GED educators covering Science, Mathematics, RLA, and Social Studies with exam-focused content delivery and effective classroom methods."
            />

            <ProgramCard
              title="Cambridge Teacher Training"
              level="YDP Programs"
              duration="2 Months"
              description="Cambridge curriculum teacher training covering Science, Mathematics, and English with syllabus understanding, assessment methods, and modern teaching techniques."
            />

            <ProgramCard
              title="Pearson Science Training"
              level="YDP Programs"
              duration="2 Months"
              description="Specialized teacher training focused on Pearson Science curriculum, including concept clarity, experiments, assessment styles, and student-centered teaching."
            />

            <ProgramCard
              title="Singapore Math Training"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training based on Singapore Math methodology, emphasizing problem-solving, model methods, logical thinking, and deep conceptual understanding."
            />

            <ProgramCard
              title="Olympiad Math Training"
              level="YDP Programs"
              duration="2 Months"
              description="Advanced math teacher training for Olympiad preparation, focusing on logical reasoning, critical thinking, and competitive problem-solving techniques."
            />

            <ProgramCard
              title="STEM Teacher Training"
              level="YDP Programs"
              duration="2 Months"
              description="Integrated STEM teacher training covering Science, Technology, Engineering, and Mathematics through hands-on projects, innovation, and inquiry-based learning."
            />

            <ProgramCard
              title="Unplugged Coding Training"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training on unplugged coding concepts, teaching computational thinking, logic, and problem-solving without using computers or devices."
            />

            <ProgramCard
              title="Classroom Speaking Training"
              level="YDP Programs"
              duration="2 Months"
              description="Training for teachers to improve classroom speaking skills, communication confidence, student engagement, and effective instructional delivery."
            />

            <ProgramCard
              title="AI for Smart Teachers"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training on using AI tools for lesson planning, assessments, content creation, productivity, and smart classroom management."
            />

            <ProgramCard
              title="Oxford Social Studies"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training based on Oxford Social Studies curriculum, focusing on concept teaching, discussion skills, and learner-centered approaches."
            />

            <ProgramCard
              title="Oxford Geography"
              level="YDP Programs"
              duration="2 Months"
              description="Oxford Geography teacher training covering physical and human geography, map skills, case studies, and effective geography teaching methods."
            />

            <ProgramCard
              title="Oxford History"
              level="YDP Programs"
              duration="2 Months"
              description="Teacher training for Oxford History curriculum, focusing on historical thinking, timelines, source analysis, and engaging storytelling techniques."
            />

            <ProgramCard
              title="Essay Writing for Teachers"
              level="YDP Programs"
              duration="2 Months"
              description="စာစာစီကုံး သင်ကြားနည်းအတွက် ဆရာမများကို ရည်ရွယ်ပြီး အကြောင်းအရာဖွဲ့စည်းပုံ၊ စာရေးနည်း၊ စာမေးပွဲအတွက် လမ်းညွှန်ချက်များကို သင်ကြားပေးသည်။"
            />

            <ProgramCard
              title="Lesson Planning Training"
              level="YDP Programs"
              duration="2 Months"
              description="Lesson planning training for Pre-School and Primary teachers, covering objectives, activities, assessments, and age-appropriate teaching strategies."
            />
          </div>

          {/* Tab 2: Online Courses */}
          <div
            id="online-courses"
            className={`tt-tab-content ${activeTab === "online-courses" ? "active" : ""}`}
          >
            <h2 className="tt-main-title">Online Learning Modules</h2>

            <ProgramCard
              title="GED Foundation Group"
              level="YDP Programs"
              duration="4 Months"
              description="Online group classes designed to build a strong GED foundation in Math, Science, RLA, and Social Studies through guided lessons, peer learning, and structured exam preparation."
            />

            <ProgramCard
              title="GED Foundation 1-on-1"
              level="YDP Programs"
              duration="4 Months"
              description="Personalized one-on-one GED foundation classes focused on strengthening weak areas in Math, Science, RLA, and Social Studies with tailored lessons and targeted practice."
            />

            <ProgramCard
              title="GED Intensive"
              level="YDP Programs"
              duration="6 weeks"
              description="Fast-paced GED preparation program designed to help students review key concepts, practice exam questions, and boost confidence in a short period of time."
            />

            <ProgramCard
              title="IGCSE" 
              level="YDP Programs"
              duration="1 Year"
              description="Comprehensive IGCSE program covering core subjects with structured lessons, syllabus-based learning, and exam-focused preparation to achieve strong academic results."
            />

            <ProgramCard
              title="Pre-GED Online Class"
              level="YDP Programs"
              duration="4 Months"
              description="Beginner-friendly classes that build essential skills in Math, Science, English, and Social Studies to prepare students for entry into GED programs."
            />

            <ProgramCard
              title="Cambridge Group Class"
              level="YDP Programs"
              duration="4 Months"
              description="Interactive group classes based on the Cambridge curriculum, covering Science, Mathematics, and English with collaborative learning and exam preparation."
            />

            <ProgramCard
              title="Cambridge 1-on-1 Class"
              level="YDP Programs"
              duration="4 Months"
              description="One-on-one Cambridge classes offering personalized support, flexible pacing, and focused preparation in Science, Mathematics, and English."
            />

            <ProgramCard
              title="Myanmar Language Class"
              level="YDP Programs"
              duration="4 Months"
              description="အွန်လိုင်း မြန်မာစာသင်တန်းဖြစ်ပြီး မူလတန်းနှင့် အလယ်တန်းအဆင့်ကျောင်းသားများအတွက် စာဖတ်၊ စာရေး၊ သဒ္ဒါနှင့် စာနားလည်မှုကို စနစ်တကျ သင်ကြားပေးပါသည်။"
            />

            <ProgramCard
              title="STEM for Kids"
              level="YDP Programs"
              duration="4 Months"
              description="Fun and interactive STEM classes where kids explore Science, Technology, Engineering, and Math through hands-on activities, experiments, and creative problem-solving."
            />

            <ProgramCard
              title="Unplugged Coding"
              level="YDP Programs"
              duration="4 Months"
              description="Coding fundamentals taught without computers, helping students develop logical thinking, algorithms, and problem-solving skills through games and activities."
            />

            <ProgramCard
              title="AI for Kids"
              level="YDP Programs"
              duration="4 Months"
              description="Beginner-friendly AI classes introducing children to artificial intelligence, digital creativity, safe technology use, and basic computational thinking."
            />

            <ProgramCard
              title="Oxford Social Studies"
              level="YDP Programs"
              duration="4 Months"
              description="Curriculum-based Social Studies classes using the Oxford syllabus, focusing on critical thinking, discussions, and real-world understanding."
            />

            <ProgramCard
              title="English Grammar Class"
              level="YDP Programs"
              duration="4 Months"
              description="Focused English Grammar classes covering sentence structure, tenses, parts of speech, and writing skills to improve accuracy and communication."
            />
          </div>

          {/* Tab 3: Campus Programs */}
          <div
            id="campus-programs"
            className={`tt-tab-content ${activeTab === "campus-programs" ? "active" : ""}`}
          >
            <h2 className="tt-main-title">On-Campus Experience</h2>

            <ProgramCard
              title="GED Fast Track"
              level="YDP Programs"
              duration="5 months"
              description="On-campus GED Fast Track program covering Math, Science, RLA, and Social Studies with intensive daily classes, practice tests, and exam-focused preparation."
            />

            <ProgramCard
              title="IGCSE Program"
              level="YDP Programs"
              duration="5 Months"
              description="On-campus IGCSE preparation program covering core subjects with syllabus-based teaching, exam techniques, and guided classroom practice."
            />

            <ProgramCard
              title="SAT Prep Program"
              level="YDP Programs"
              duration="5 Months"
              description="On-campus SAT preparation program focusing on Math, Evidence-Based Reading, Writing skills, test strategies, and timed practice."
            />

            <ProgramCard
              title="ACT Prep Program"
              level="YDP Programs"
              duration="5 Months"
              description="On-campus ACT preparation covering English, Math, Reading, and Science with strategy-based lessons and mock exams."
            />

            <ProgramCard
              title="Duolingo English Test"
              level="YDP Programs"
              duration="5 Months"
              description="On-campus Duolingo English Test training focusing on speaking, writing, reading, and listening skills with real test practice."
            />

            <ProgramCard
              title="English 4 Skills"
              level="YDP Programs"
              duration="5 Months"
              description="On-campus English 4 Skills program developing Listening, Speaking, Reading, and Writing through interactive lessons and guided practice."
            />
          </div>
        </div>
      </section>

      {/* ==================== WHAT'S INCLUDED SECTION ==================== */}
      <section className="ged-included-section">
        <div className="ged-included-container">
          <h1 className="ged-included-title">
            What's Included in Your Enrollment
          </h1>

          {/* Included Features Grid */}
          <div className="ged-included-grid">
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>
                Assistance with GED account registration (including consent
                form)
              </p>
            </div>
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>Ready Tests and official GED Tests without service fees</p>
            </div>
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>
                Free attendance to next batch after completing Foundation or
                Intensive class
              </p>
            </div>
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>Three-day free guidance session before the GED real test</p>
            </div>
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>Awards and prizes for outstanding presentation results</p>
            </div>
            <div className="included-item">
              <span className="check-icon">✓</span>
              <p>Practice books, PowerPoint materials, and flash questions</p>
            </div>
          </div>

          {/* ==================== FINAL CALL TO ACTION SECTION ==================== */}
          <div className="ged-final-cta-box">
            <h2>Ready to Get Started?</h2>
            <p>
              New classes begin every month. Contact us to schedule a placement
              test and start your journey.
            </p>
            <div className="cta-button-group">
              <Link
                to="/contact"
                className="schedule-btn"
                onClick={scrollToTop}
              >
                Schedule Placement Test
              </Link>
              <a href="tel:5551234567" className="call-btn">
                Call (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
