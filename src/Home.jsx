import { Link } from 'react-router-dom';

const Home = () => {
  // Scroll to top function for navigation links
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ==================== HERO SECTION ==================== */}
      <section className="edu-hero-main-section">
        <div className="edu-hero-grid">
          <div className="edu-pill-frame pill-frame1">
            <div className="edu-pill-frame-outline"></div>
          </div>
          <div className="edu-hero-text-block">
            <span className="edu-label-top">Learn From Today</span>
            <h1 className="edu-hero-heading">
              Best Academic Online Learning Platform
            </h1>
            <p className="edu-hero-subtext">
              Education is the most powerful weapon you can use to change the world.
            </p>
            <Link 
              to="/programs" 
              onClick={scrollToTop}
              className="edu-cta-button"
              aria-label="Explore available courses"
            >
              Explore Courses
            </Link>
          </div>
          <div className="edu-pill-frame pill-frame2">
            <div className="edu-pill-frame-outline"></div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURES/WHY CHOOSE US SECTION ==================== */}
      <section className="container">
        <div className="badge">Why Choose Us</div>
        <h1>
          Everything You Need to <span className="Succeed">Succeed</span>
        </h1>
        <p className="description">
          We provide all the tools, resources, and support you need to earn your
          GED diploma and open doors to new opportunities.
        </p>

        <div className="card-wrapper">
          {/* Feature Card 1: Comprehensive Curriculum */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M192 576L512 576C529.7 576 544 561.7 544 544C544 526.3 529.7 512 512 512L512 445.3C530.6 438.7 544 420.9 544 400L544 112C544 85.5 522.5 64 496 64L448 64L448 233.4C448 245.9 437.9 256 425.4 256C419.4 256 413.6 253.6 409.4 249.4L368 208L326.6 249.4C322.4 253.6 316.6 256 310.6 256C298.1 256 288 245.9 288 233.4L288 64L192 64C139 64 96 107 96 160L96 480C96 533 139 576 192 576zM160 480C160 462.3 174.3 448 192 448L448 448L448 512L192 512C174.3 512 160 497.7 160 480z"/></svg>
            </div>
            <h3>Comprehensive Curriculum</h3>
            <p>
              Complete preparation covering all four GED test subjects: Math,
              Science, Social Studies, and Language Arts.
            </p>
          </div>

          {/* Feature Card 2: Small Class Sizes */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 64C355.3 64 384 92.7 384 128C384 163.3 355.3 192 320 192C284.7 192 256 163.3 256 128C256 92.7 284.7 64 320 64zM416 376C416 401 403.3 423 384 435.9L384 528C384 554.5 362.5 576 336 576L304 576C277.5 576 256 554.5 256 528L256 435.9C236.7 423 224 401 224 376L224 336C224 283 267 240 320 240C373 240 416 283 416 336L416 376zM160 96C190.9 96 216 121.1 216 152C216 182.9 190.9 208 160 208C129.1 208 104 182.9 104 152C104 121.1 129.1 96 160 96zM176 336L176 368C176 400.5 188.1 430.1 208 452.7L208 528C208 529.2 208 530.5 208.1 531.7C199.6 539.3 188.4 544 176 544L144 544C117.5 544 96 522.5 96 496L96 439.4C76.9 428.4 64 407.7 64 384L64 352C64 299 107 256 160 256C172.7 256 184.8 258.5 195.9 262.9C183.3 284.3 176 309.3 176 336zM432 528L432 452.7C451.9 430.2 464 400.5 464 368L464 336C464 309.3 456.7 284.4 444.1 262.9C455.2 258.4 467.3 256 480 256C533 256 576 299 576 352L576 384C576 407.7 563.1 428.4 544 439.4L544 496C544 522.5 522.5 544 496 544L464 544C451.7 544 440.4 539.4 431.9 531.7C431.9 530.5 432 529.2 432 528zM480 96C510.9 96 536 121.1 536 152C536 182.9 510.9 208 480 208C449.1 208 424 182.9 424 152C424 121.1 449.1 96 480 96z"/></svg>
            </div>
            <h3>Class Sizes</h3>
            <p>
              Maximum 15 students per class ensures personalized attention and
              individualized support.
            </p>
          </div>

          {/* Feature Card 3: Flexible Scheduling */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M416 64C433.7 64 448 78.3 448 96L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 96C192 78.3 206.3 64 224 64C241.7 64 256 78.3 256 96L256 128L384 128L384 96C384 78.3 398.3 64 416 64zM438 225.7C427.3 217.9 412.3 220.3 404.5 231L285.1 395.2L233 343.1C223.6 333.7 208.4 333.7 199.1 343.1C189.8 352.5 189.7 367.7 199.1 377L271.1 449C276.1 454 283 456.5 289.9 456C296.8 455.5 303.3 451.9 307.4 446.2L443.3 259.2C451.1 248.5 448.7 233.5 438 225.7z"/></svg>
            </div>
            <h3>Flexible Scheduling</h3>
            <p>
              Morning, evening, and weekend classes to fit your busy lifestyle
              and work commitments.
            </p>
          </div>

          {/* Feature Card 4: Proven Results */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M341.9 38.1C328.5 29.9 311.6 29.9 298.2 38.1C273.8 53 258.7 57 230.1 56.4C214.4 56 199.8 64.5 192.2 78.3C178.5 103.4 167.4 114.5 142.3 128.2C128.5 135.7 120.1 150.4 120.4 166.1C121.1 194.7 117 209.8 102.1 234.2C93.9 247.6 93.9 264.5 102.1 277.9C117 302.3 121 317.4 120.4 346C120 361.7 128.5 376.3 142.3 383.9C164.4 396 175.6 406 187.4 425.4L138.7 522.5C132.8 534.4 137.6 548.8 149.4 554.7L235.4 597.7C246.9 603.4 260.9 599.1 267.1 587.9L319.9 492.8L372.7 587.9C378.9 599.1 392.9 603.5 404.4 597.7L490.4 554.7C502.3 548.8 507.1 534.4 501.1 522.5L452.5 425.3C464.2 405.9 475.5 395.9 497.6 383.8C511.4 376.3 519.8 361.6 519.5 345.9C518.8 317.3 522.9 302.2 537.8 277.8C546 264.4 546 247.5 537.8 234.1C522.9 209.7 518.9 194.6 519.5 166C519.9 150.3 511.4 135.7 497.6 128.1C472.5 114.4 461.4 103.3 447.7 78.2C440.2 64.4 425.5 56 409.8 56.3C381.2 57 366.1 52.9 341.7 38zM320 160C373 160 416 203 416 256C416 309 373 352 320 352C267 352 224 309 224 256C224 203 267 160 320 160z"/></svg>
            </div>
            <h3>Proven Results</h3>
            <p>
              85% of our students pass their GED test on the first attempt with
              high scores.
            </p>
          </div>

          {/* Feature Card 5: Modern Resources */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M32 176C32 134.5 63.6 100.4 104 96.4L104 96L384 96C437 96 480 139 480 192L480 368L304 368C264.2 368 232 400.2 232 440L232 500C232 524.3 212.3 544 188 544C163.7 544 144 524.3 144 500L144 272L80 272C53.5 272 32 250.5 32 224L32 176zM268.8 544C275.9 530.9 280 515.9 280 500L280 440C280 426.7 290.7 416 304 416L552 416C565.3 416 576 426.7 576 440L576 464C576 508.2 540.2 544 496 544L268.8 544zM112 144C94.3 144 80 158.3 80 176L80 224L144 224L144 176C144 158.3 129.7 144 112 144z"/></svg>
            </div>
            <h3>Modern Resources</h3>
            <p>
              Access to online practice tests, and digital
              learning materials.
            </p>
          </div>

          {/* Feature Card 6: Supportive Environment */}
          <div className="card">
            <div className="iconholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M576 96C576 204.1 499.4 294.3 397.6 315.4C389.7 257.3 363.6 205 325.1 164.5C365.2 104 433.9 64 512 64L544 64C561.7 64 576 78.3 576 96zM64 160C64 142.3 78.3 128 96 128L128 128C251.7 128 352 228.3 352 352L352 544C352 561.7 337.7 576 320 576C302.3 576 288 561.7 288 544L288 384C164.3 384 64 283.7 64 160z"/></svg>
            </div>
            <h3>Supportive Environment</h3>
            <p>
              Caring instructors and counselors dedicated to your success every
              step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT SECTION WITH IMAGES ==================== */}
      <section className="infosection">
        <div className="infochild1">
          <div className="img1"></div>
          <div className="img2"></div>
        </div>
        <div className="infochild2">
          <div className="content-shield">
            <div className="abtschbox">About our school</div>
            <h1 className="main-hadding1">4+ year of helping</h1>
            <h1 className="main-heading2">
              Helping Students Achieve Their Dreams
            </h1>

            <p className="intro-text">
              Founded in 2022, YDP International School has been a beacon of hope for
              anyone seeking to complete their high school education. Our
              dedicated team of experienced educators has helped over 500+
              students earn their GED diplomas and move forward in their careers
              and education.
            </p>

            <ul className="perks-group">
              <li className="perk-row">
                <span className="status-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                </span>
                Modern facilities with the latest learning technology
              </li>
              <li className="perk-row">
                <span className="status-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                </span>
                Free tutoring and study resources for all students
              </li>
              <li className="perk-row">
                <span className="status-badge">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                </span>
                Career counseling and college preparation support
              </li>
            </ul>

            <Link to="/about" className="portal-link" onClick={scrollToTop}>
              Learn More About Us <span className="pointer-icon">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== STATISTICS SECTION ==================== */}
      <section className="stats-container">
        <div className="stat-box">
          <h2>300+</h2>
          <h3>Graduates</h3>
          <p>Students who earned their GED</p>
        </div>

        <div className="stat-box">
          <h2>85%</h2>
          <h3>Pass Rate</h3>
          <p>First-attempt success rate</p>
        </div>

        <div className="stat-box">
          <h2>10+</h2>
          <h3>Years</h3>
          <p>Of educational excellence</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <h3>Instructors</h3>
          <p>Certified professionals</p>
        </div>
      </section>

      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section className="testimonial-section">
  <div className="section-tag">Success Stories</div>
  <h1 className="section-title">
    What Our <span>Graduates</span> Say
  </h1>

  <div className="testimonial-container">
    <div className="testimonial-track">

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "AI ဟာ ယနေ့ခေတ်မှာ လူတိုင်းအတွက် အရေးကြီးပြီး ဆရာ/မတွေက လွယ်ကူစွာ နားလည်အောင် သင်ကြားပေးပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>May Waine</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "သင်ခန်းစာတွေကို နွေးထွေးပြီး ပေါ့ပါးတဲ့ပတ်ဝန်းကျင်မှာ သင်ယူနိုင်တာကြောင့် အလွန်ပျော်ရွှင်ရပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Mi Mi</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "AI နည်းပညာကို လက်တွေ့အသုံးချနိုင်မယ့် ဗဟုသုတများ ရရှိခဲ့ပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Nwe Soe</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "ဆရာ/မတွေက စိတ်ရှည်ရှည်နဲ့ တစ်ဆင့်ချင်း ရှင်းပြပေးတာကြောင့် အလွယ်တကူ နားလည်နိုင်ပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>H🫶🏻</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "AI ကို အသုံးပြုခြင်းကြောင့် သင်ကြားရေးမှာ အချိန်ကုန်သက်သာပြီး ပိုမို စိတ်ဝင်စားဖွယ် ဖြစ်လာပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Aye Thida Kyaw</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "မိသားစုလို ပတ်ဝန်းကျင်မှာ သင်ယူရတာကြောင့် အလွန်အဆင်ပြေပြီး ပျော်ရွှင်ရပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Mg Lucky</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "ဆရာ/မတွေက စိတ်ရှည်ပြီး ဂရုစိုက်စွာ သင်ကြားပေးတာကြောင့် စိတ်ကျေနပ်မှု ရရှိပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Nady Nyla</h4>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div>
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "သင်ခန်းစာတွေကို ရှင်းလင်းစွာ လမ်းညွှန်ပေးတာကြောင့် နားလည်ရ လွယ်ကူပါတယ်။"
          </div>
        </div>
        <div className="user-info">
          <div className="user-img"></div>
          <div className="user-details">
            <h4>Anonymous</h4>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ==================== CTA (CALL TO ACTION) SECTION ==================== */}
      <section className="chapter-hero-section">
        <div className="chapter-banner-card">
          <h1 className="chapter-title">
            Ready to Start Your{" "}
            <span className="chapter-title-accent">New Chapter?</span>
          </h1>

          <p className="chapter-description">
            Take the first step toward your GED diploma today. Our admissions
            team is ready to help you begin your educational journey.
          </p>

          <div className="chapter-button-group">
            <Link to="/contact" className="chapter-btn chapter-btn-primary" onClick={scrollToTop}>
              Contact us
            </Link>
            <Link to="/contact" className="chapter-btn chapter-btn-secondary" onClick={scrollToTop}>
              About us
            </Link>
          </div>

          <div className="chapter-footer-info">
            <span>New classes start every month</span>
            <span className="chapter-dot">•</span>
            <span>Financial aid available</span>
            <span className="chapter-dot">•</span>
            <span>Free practice tests</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;