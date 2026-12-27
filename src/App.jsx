
import {
  ArrowUpRight,
  ArrowRight,
  HeartPulse,
  Menu,
  X,
  CalendarDays,
  Clock3,
  MapPin,
  Check,
  ChevronDown,
  Sun,
  Moon,
  ArrowUp,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import "./App.css";

const specialties = [
  {
    number: "01",
    title: "Preventive Cardiology",
    text: "Proactive heart health, risk assessment and prevention strategies designed around your life.",
  },
  {
    number: "02",
    title: "Clinical Cardiology",
    text: "Comprehensive diagnosis and thoughtful management of cardiovascular conditions.",
  },
  {
    number: "03",
    title: "Heart Health Screening",
    text: "A clearer understanding of your cardiovascular health through personalised evaluations.",
  },
];

const faqs = [
  {
    question: "Do I need a referral for my first appointment?",
    answer:
      "You can request an appointment directly. Bring any previous medical reports and a list of your current medications.",
  },
  {
    question: "What should I bring to my consultation?",
    answer:
      "Previous reports, prescriptions, relevant test results and any questions you would like to discuss.",
  },
  {
    question: "Can I book a follow-up consultation?",
    answer:
      "Yes. Follow-up appointments can be requested through the appointment form or by contacting the clinic.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("medora-theme") === "dark";
    } catch {
      return false;
    }
  });

  // Theme toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", darkMode);
    document.body.classList.toggle("dark-theme", darkMode);

    try {
      localStorage.setItem("medora-theme", darkMode ? "dark" : "light");
    } catch {
      // Theme still works for this session.
    }
  }, [darkMode]);

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Show back-to-top button after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="site-shell">
      {/* Announcement */}
      <div className="announcement">
        <span className="announcement-dot" />
        Thoughtful care. Healthier hearts.
        <span className="announcement-right">
          Taking appointments for January 2027
        </span>
      </div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <HeartPulse size={23} strokeWidth={1.7} />
          </span>

          <span>
            MEDORA
            <small>THE ART OF BETTER HEALTH</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#specialties" onClick={closeMenu}>Specialties</a>
          <a href="#approach" onClick={closeMenu}>My Approach</a>
          <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setDarkMode((current) => !current)}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            title={darkMode ? "Light theme" : "Dark theme"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a className="nav-cta" href="#appointment" onClick={closeMenu}>
            Book a Consultation <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              CARDIOLOGY & PREVENTIVE CARE
            </div>

            <h1>
              Your heart.
              <br />
              Your health.
              <br />
              <em>Your life.</em>
            </h1>

            <p className="hero-description">
              Exceptional heart care begins with understanding you.
              Personalised medicine, thoughtful conversations and
              a commitment to your long-term wellbeing.
            </p>

            <div className="hero-actions">
              <a href="#appointment" className="button-primary">
                Schedule a Visit <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="text-link">
                Meet Dr. Meera <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <HeartPulse size={20} />
              </div>

              <div>
                <strong>Care that puts you first.</strong>
                <span>Every heartbeat. Every individual.</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=85"
                alt="Mock professional doctor portrait"
                loading="eager"
              />

              <div className="image-caption">
                <span>01 / YOUR HEALTH JOURNEY</span>
                <ArrowUpRight size={18} />
              </div>
            </div>

            <div className="floating-card">
              <div className="floating-card-top">
                <span className="card-icon">
                  <HeartPulse size={20} />
                </span>
                <span className="status-dot" />
              </div>

              <strong>Care beyond the clinic.</strong>

              <p>
                Because your wellbeing deserves more than a consultation.
              </p>

              <a href="#approach">
                Discover our approach <ArrowRight size={14} />
              </a>
            </div>

            <div className="hero-side-label">
              EXPERTISE · EMPATHY · EXCELLENCE
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-strip">
          <div>
            <span className="stat-number">12<span>+</span></span>
            <span className="stat-label">Years of experience</span>
          </div>

          <div>
            <span className="stat-number">5k<span>+</span></span>
            <span className="stat-label">Consultations</span>
          </div>

          <div>
            <span className="stat-number">1:1</span>
            <span className="stat-label">Personalised care</span>
          </div>

          <div className="stats-note">
            <span>YOUR HEART,</span>
            <span>IN GOOD HANDS.</span>
          </div>
        </section>

        {/* About */}
        <section className="about section-padding reveal" id="about">
          <div className="section-label">
            <span>01</span> / GET TO KNOW YOUR DOCTOR
          </div>

          <div className="about-grid">
            <div className="about-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1000&q=85"
                alt="Mock doctor profile photograph"
                loading="lazy"
              />

              <div className="image-note">
                <span>DR. MEERA SHAH</span>
                <span>YOUR PARTNER IN HEART HEALTH</span>
              </div>
            </div>

            <div className="about-content">
              <span className="small-kicker">
                MEDICINE WITH A HUMAN TOUCH
              </span>

              <h2>
                Beyond the
                <br />
                diagnosis.
                <br />
                <em>Into your story.</em>
              </h2>

              <p>
                I believe great healthcare starts with listening.
                Understanding your concerns, your lifestyle and
                your goals helps us build a care plan that is
                truly yours.
              </p>

              <p>
                My practice brings together evidence-based
                cardiology, preventive health and a personal
                approach to every consultation.
              </p>

              <div className="doctor-credentials">
                <div>
                  <span>QUALIFICATION</span>
                  <strong>MD, DM Cardiology</strong>
                </div>

                <div>
                  <span>EXPERIENCE</span>
                  <strong>12+ Years in Practice</strong>
                </div>
              </div>

              <a href="#appointment" className="text-link">
                Get to know my practice <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* Specialties */}
        <section className="specialties section-padding reveal" id="specialties">
          <div className="section-label">
            <span>02</span> / AREAS OF EXPERTISE
          </div>

          <div className="section-heading">
            <div>
              <span className="small-kicker">
                A THOUGHTFUL APPROACH TO EVERY HEART
              </span>

              <h2>
                Care that goes
                <br />
                <em>deeper.</em>
              </h2>
            </div>

            <p>
              Every individual is different. Your care should be,
              too. Explore the services designed around your
              cardiovascular health.
            </p>
          </div>

          <div className="specialty-grid">
            {specialties.map((item) => (
              <article className="specialty-card" key={item.number}>
                <div className="specialty-top">
                  <span>{item.number}</span>
                  <ArrowUpRight size={20} />
                </div>

                <div className="specialty-icon">
                  <HeartPulse size={29} strokeWidth={1.4} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.text}</p>

                <a href="#appointment">
                  Explore this service <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="approach reveal" id="approach">
          <div className="approach-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85"
              alt="Mock consultation scene with doctor and patient"
              loading="lazy"
            />
          </div>

          <div className="approach-content">
            <div className="section-label light">
              <span>03</span> / THE MEDORA DIFFERENCE
            </div>

            <h2>
              Medicine is
              <br />
              science.
              <br />
              Care is <em>personal.</em>
            </h2>

            <p>
              A good consultation should leave you feeling
              heard, informed and confident about your
              next steps.
            </p>

            <div className="approach-points">
              <div><Check size={17} /> Time to listen and understand</div>
              <div><Check size={17} /> Clear, thoughtful explanations</div>
              <div><Check size={17} /> Personalised care plans</div>
              <div><Check size={17} /> A focus on long-term wellbeing</div>
            </div>

            <a href="#appointment" className="button-light">
              Experience Personalised Care <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonial section-padding reveal" id="testimonials">
          <div className="section-label">
            <span>04</span> / PATIENT EXPERIENCES
          </div>

          <div className="testimonial-inner">
            <span className="quote-mark">“</span>

            <h2>
              The difference was not just in the treatment.
              It was in the way everything was <em>explained,
              understood and cared for.</em>
            </h2>

            <div className="testimonial-author">
              <div className="author-line" />

              <div>
                <strong>MOCK PATIENT TESTIMONIAL</strong>
                <span>Illustrative sample content</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq section-padding reveal" id="faq">
          <div className="section-label">
            <span>05</span> / BEFORE YOUR VISIT
          </div>

          <div className="faq-grid">
            <div>
              <span className="small-kicker">A LITTLE CLARITY</span>

              <h2>
                Questions?
                <br />
                <em>We're here.</em>
              </h2>

              <p>
                Everything you need to feel prepared for your first visit.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={faq.question}>
                  <button
                    className="faq-question"
                    type="button"
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                    aria-expanded={activeFaq === index}
                  >
                    {faq.question}

                    <ChevronDown
                      size={18}
                      className={activeFaq === index ? "rotated" : ""}
                    />
                  </button>

                  {activeFaq === index && (
                    <p className="faq-answer">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Appointment */}
        <section className="appointment reveal" id="appointment">
          <div className="appointment-content">
            <div className="section-label light">
              <span>06</span> / YOUR NEXT STEP
            </div>

            <h2>
              Your heart deserves
              <br />
              <em>the best care.</em>
            </h2>

            <p>
              Start a conversation about your health.
              We look forward to meeting you.
            </p>

            <div className="clinic-details">
              <div><Clock3 size={18} /> Mon – Sat, 10 AM – 6 PM</div>
              <div><MapPin size={18} /> Medora Heart Clinic, Pune</div>
              <div><CalendarDays size={18} /> By appointment</div>
            </div>
          </div>

          <form
            className="appointment-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <span className="form-kicker">REQUEST A CONSULTATION</span>
            <h3>Let's get started.</h3>

            {submitted ? (
              <div className="success-message">
                <Check size={28} />
                <strong>Request received!</strong>
                <p>
                  This is a demo form. No appointment has actually been booked.
                </p>
              </div>
            ) : (
              <>
                <label>
                  Your name
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label>
                  Email address
                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Phone number
                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                    required
                  />
                </label>

                <label>
                  What would you like help with?
                  <select defaultValue="" required>
                    <option value="" disabled>Select a service</option>
                    <option>General Consultation</option>
                    <option>Preventive Cardiology</option>
                    <option>Heart Health Screening</option>
                    <option>Follow-up Appointment</option>
                  </select>
                </label>

                <button className="button-primary form-submit" type="submit">
                  Request an Appointment <ArrowUpRight size={17} />
                </button>

                <span className="form-disclaimer">
                  Demo form only. Your information is not sent anywhere.
                </span>
              </>
            )}
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon">
            <HeartPulse size={23} />
          </span>

          <span>
            MEDORA
            <small>THE ART OF BETTER HEALTH</small>
          </span>
        </a>

        <span className="footer-note">
          MOCK MEDICAL PORTFOLIO · DEMONSTRATION WEBSITE
        </span>

        <a
          href="https://www.dypcoei.edu.in/incubation-centre/"
          target="_blank"
          rel="noopener noreferrer"
          className="incubation-credit"
        >
          Designed by Incubation Center, DYPCOEI
        </a>

        <span className="copyright">
          © 2026 MEDORA. ALL RIGHTS RESERVED.
        </span>
      </footer>

      {/* Floating Back to Top */}
      <button
        className={`back-to-top ${showBackToTop ? "visible" : ""}`}
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={21} />
      </button>
    </div>
  );
}

export default App;
