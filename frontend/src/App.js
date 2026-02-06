import { useState, useEffect, useRef } from "react";
import "@/App.css";
import { Cake, Heart, Star, PartyPopper, Gift, ChefHat, MapPin, Phone, Mail, Clock, X, ChevronDown } from "lucide-react";

const GALLERY_IMAGES = [
  {
    url: "https://images.pexels.com/photos/3923555/pexels-photo-3923555.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Black and gold luxury wedding cake",
    category: "Wedding",
    title: "Midnight Elegance",
    span: "span-tall"
  },
  {
    url: "https://images.unsplash.com/photo-1761110657716-1eb3cb62de97?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Three tiered white cakes with pink roses",
    category: "Wedding",
    title: "Rose Garden Tiers",
    span: ""
  },
  {
    url: "https://images.unsplash.com/photo-1761637604976-40612bc4544c?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Chocolate cake with almonds",
    category: "Celebration",
    title: "Chocolate Dream",
    span: ""
  },
  {
    url: "https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Miniature cakes and desserts",
    category: "Events",
    title: "Petite Delights",
    span: "span-wide"
  },
  {
    url: "https://images.unsplash.com/photo-1634839582502-c5d12a99db7d?crop=entropy&cs=srgb&fm=jpg&q=85",
    alt: "Birthday cake with candles",
    category: "Birthday",
    title: "Birthday Bliss",
    span: ""
  },
  {
    url: "https://images.pexels.com/photos/7248037/pexels-photo-7248037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Elegant three-tier wedding cake with flowers",
    category: "Wedding",
    title: "Floral Fantasy",
    span: ""
  }
];

const SERVICES = [
  {
    icon: <Heart size={24} />,
    title: "Wedding Cakes",
    desc: "Multi-tiered masterpieces crafted to match your love story. Every layer tells a tale of elegance and devotion."
  },
  {
    icon: <PartyPopper size={24} />,
    title: "Anniversary Cakes",
    desc: "Celebrate milestones with cakes as timeless as your journey together. Custom designs for every year."
  },
  {
    icon: <Gift size={24} />,
    title: "Birthday Cakes",
    desc: "From whimsical to sophisticated, we create birthday cakes that make wishes come true."
  },
  {
    icon: <Star size={24} />,
    title: "Custom Creations",
    desc: "Your imagination, our artistry. Bespoke cakes designed from scratch for any occasion."
  },
  {
    icon: <Cake size={24} />,
    title: "Event Dessert Tables",
    desc: "Complete dessert spreads featuring cupcakes, pastries, and showstopping centerpiece cakes."
  },
  {
    icon: <ChefHat size={24} />,
    title: "Tasting Sessions",
    desc: "Schedule a private tasting to discover your perfect flavor combination and design."
  }
];

/* ===== NAVIGATION ===== */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`} data-testid="main-navigation">
        <div className="nav-inner">
          <a href="#home" className="nav-logo" data-testid="nav-logo">
            Key's Cake <span>&</span> Bakery
          </a>
          <button
            className={`mobile-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links ${menuOpen ? "open" : ""}`} data-testid="nav-links">
            <li><a href="#home" onClick={handleNavClick} data-testid="nav-link-home">Home</a></li>
            <li><a href="#about" onClick={handleNavClick} data-testid="nav-link-about">About</a></li>
            <li><a href="#services" onClick={handleNavClick} data-testid="nav-link-services">Services</a></li>
            <li><a href="#gallery" onClick={handleNavClick} data-testid="nav-link-gallery">Gallery</a></li>
            <li><a href="#contact" onClick={handleNavClick} data-testid="nav-link-contact">Contact</a></li>
            <li><a href="#contact" onClick={handleNavClick} className="nav-cta" data-testid="nav-cta-button">Order Now</a></li>
          </ul>
        </div>
      </nav>
      <div
        className={`mobile-overlay ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}

/* ===== HERO ===== */
function Hero() {
  return (
    <section id="home" className="hero" data-testid="hero-section">
      <div className="hero-bg">
        <img
          src="https://images.pexels.com/photos/7248037/pexels-photo-7248037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          alt="Elegant three-tier wedding cake with flowers"
          loading="eager"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge" data-testid="hero-badge">Handcrafted With Love</span>
        <h1 className="hero-title" data-testid="hero-title">
          Where Every Cake<br />
          <span className="highlight">Tells a Story</span>
        </h1>
        <p className="hero-subtitle" data-testid="hero-subtitle">
          Artisan cakes crafted with passion for life's most precious
          celebrations. From elegant weddings to joyful birthdays,
          every creation is a masterpiece.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-gold" data-testid="hero-cta-primary">
            Order Your Cake
          </a>
          <a href="#gallery" className="btn-outline-white" data-testid="hero-cta-secondary">
            View Our Creations
          </a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <ChevronDown size={16} />
        <div className="scroll-line" />
      </div>
    </section>
  );
}

/* ===== ABOUT ===== */
function About() {
  return (
    <section id="about" className="about section-lg" data-testid="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper reveal">
            <img
              src="https://images.pexels.com/photos/16140003/pexels-photo-16140003.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Pastry chefs decorating cakes"
              className="about-image"
              loading="lazy"
            />
            <div className="about-image-accent" />
          </div>
          <div className="about-text reveal">
            <span className="section-label">Our Story</span>
            <h2 className="section-title" data-testid="about-title">A Passion Baked<br />Into Every Layer</h2>
            <p>
              What began as a kitchen filled with flour-dusted dreams has blossomed into
              a beloved bakery where artistry meets flavor. Every cake that leaves our
              hands carries a piece of our heart and decades of refined craft.
            </p>
            <p>
              We believe that a cake is more than dessert - it is the centerpiece of your
              most cherished moments. Using only the finest ingredients and time-honored
              techniques, we create edible works of art that taste as extraordinary as
              they look.
            </p>
            <div className="about-signature" data-testid="about-signature">
              Key's Cake & Bakery
            </div>
            <div className="about-stats">
              <div className="stat-item" data-testid="stat-cakes">
                <div className="stat-number">500+</div>
                <div className="stat-label">Cakes Crafted</div>
              </div>
              <div className="stat-item" data-testid="stat-years">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years of Passion</div>
              </div>
              <div className="stat-item" data-testid="stat-clients">
                <div className="stat-number">200+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== DIVIDER QUOTE ===== */
function DividerQuote() {
  return (
    <section className="divider-quote reveal" data-testid="quote-section">
      <div className="container">
        <blockquote>
          <span className="quote-mark">"</span>
          Life is short, eat the cake. And when you do, make sure it's one
          that was crafted with love, dusted with dreams, and layered
          with memories.
          <cite>Key's Cake & Bakery</cite>
        </blockquote>
      </div>
    </section>
  );
}

/* ===== SERVICES ===== */
function Services() {
  return (
    <section id="services" className="services section-lg" data-testid="services-section">
      <div className="container">
        <div className="services-header reveal">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title" data-testid="services-title">Crafted for Every Occasion</h2>
          <p className="section-desc">
            From intimate celebrations to grand events, our bespoke creations
            are tailored to make your moments unforgettable.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className="service-card reveal"
              data-testid={`service-card-${i}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== GALLERY ===== */
function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <section id="gallery" className="gallery section-lg" data-testid="gallery-section">
        <div className="container">
          <div className="gallery-header reveal">
            <span className="section-label">Our Creations</span>
            <h2 className="section-title" data-testid="gallery-title">A Taste of Our Artistry</h2>
            <p className="section-desc">
              Browse through our collection of handcrafted cakes, each one a
              unique celebration of flavor and design.
            </p>
          </div>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className={`gallery-item ${img.span} reveal`}
                onClick={() => setLightbox(img)}
                data-testid={`gallery-item-${i}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <img src={img.url} alt={img.alt} loading="lazy" />
                <div className="gallery-item-overlay">
                  <div>
                    <span className="gallery-item-label">{img.category}</span>
                    <div className="gallery-item-title">{img.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} data-testid="lightbox-modal">
          <button
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            data-testid="lightbox-close-button"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>
          <img src={lightbox.url} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}

/* ===== CONTACT ===== */
function Contact() {
  return (
    <section id="contact" className="contact section-lg" data-testid="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title" data-testid="contact-title">Let's Create Something<br />Beautiful Together</h2>
            <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
              Ready to order your dream cake? Reach out to us and let's
              start crafting your perfect creation.
            </p>
            <div className="contact-details">
              <div className="contact-detail" data-testid="contact-address">
                <div className="contact-detail-icon"><MapPin size={20} /></div>
                <div className="contact-detail-text">
                  <strong>Visit Us</strong>
                  <span>Your address here</span>
                </div>
              </div>
              <div className="contact-detail" data-testid="contact-phone">
                <div className="contact-detail-icon"><Phone size={20} /></div>
                <div className="contact-detail-text">
                  <strong>Call Us</strong>
                  <span>Your phone number here</span>
                </div>
              </div>
              <div className="contact-detail" data-testid="contact-email">
                <div className="contact-detail-icon"><Mail size={20} /></div>
                <div className="contact-detail-text">
                  <strong>Email Us</strong>
                  <span>Your email here</span>
                </div>
              </div>
              <div className="contact-detail" data-testid="contact-hours">
                <div className="contact-detail-icon"><Clock size={20} /></div>
                <div className="contact-detail-text">
                  <strong>Business Hours</strong>
                  <span>Your hours here</span>
                </div>
              </div>
            </div>
          </div>
          <div className="reveal">
            <form className="contact-form" data-testid="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="Your name" data-testid="contact-input-name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="Your email" data-testid="contact-input-email" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="Your phone number" data-testid="contact-input-phone" />
              </div>
              <div className="form-group">
                <label htmlFor="event">Event Type</label>
                <input type="text" id="event" placeholder="e.g. Wedding, Birthday, Anniversary" data-testid="contact-input-event" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" placeholder="Tell us about your dream cake..." rows="4" data-testid="contact-input-message" />
              </div>
              <button type="submit" className="btn-submit" data-testid="contact-submit-button">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== FOOTER ===== */
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" data-testid="footer-section">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <h3>Key's Cake <span>&</span> Bakery</h3>
            <p>
              Handcrafted cakes for life's sweetest moments.
              Every creation is baked with love and decorated with passion.
            </p>
            <div className="footer-signature">Baked with Love</div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home" data-testid="footer-link-home">Home</a></li>
              <li><a href="#about" data-testid="footer-link-about">About</a></li>
              <li><a href="#services" data-testid="footer-link-services">Services</a></li>
              <li><a href="#gallery" data-testid="footer-link-gallery">Gallery</a></li>
              <li><a href="#contact" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Our Specialties</h4>
            <ul>
              <li><a href="#services">Wedding Cakes</a></li>
              <li><a href="#services">Anniversary Cakes</a></li>
              <li><a href="#services">Birthday Cakes</a></li>
              <li><a href="#services">Custom Creations</a></li>
              <li><a href="#services">Event Catering</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {year} Key's Cake & Bakery. All rights reserved.</p>
          <p>Crafted with passion, served with love.</p>
        </div>
      </div>
    </footer>
  );
}

/* ===== MAIN APP ===== */
function App() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => reveals.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div data-testid="app-root">
      <Navigation />
      <Hero />
      <About />
      <DividerQuote />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
