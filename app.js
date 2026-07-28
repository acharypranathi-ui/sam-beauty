const { useState, useEffect, useRef } = React;

// Safely access firebase services initialized in index.html
const fb = window.firebaseServices || {};
const { auth, db, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, doc, setDoc } = fb;

// Simple custom SVG Icon Components for maximum reliability without external dependencies
const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#c5a880" stroke="#c5a880" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const PhoneIcon = () => (
  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MailIcon = () => (
  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const MapPinIcon = () => (
  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const ClockIcon = () => (
  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

// Services Data
const servicesData = [
  {
    id: 1,
    name: "Luxury Gold Facial",
    category: "Facial",
    price: "₹1,800",
    desc: "A premium exfoliating treatment infused with organic gold dust to rejuvenate skin, reduce fine lines, and give an instant glowing complexion.",
    img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Deep Hydration Skin Therapy",
    category: "Skin Care",
    price: "₹2,500",
    desc: "Targeted skin conditioning treatment focusing on cellular level hydration, clearing toxins, and evening out skin tones.",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    name: "Eyebrow & Upper Lip Threading",
    category: "Threading",
    price: "₹150",
    desc: "Perfect arch detailing by our threading experts, using organic cotton threads to minimize skin redness.",
    img: "https://images.unsplash.com/photo-1522337060762-d41222e25f61?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Royal Bridal Makeover",
    category: "Makeup",
    price: "₹12,000",
    desc: "Complete high-definition premium bridal package, tailored makeup matches, hairstyle setup, and accessory styling.",
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 5,
    name: "Advanced Hair Styling & Cut",
    category: "Hair",
    price: "₹950",
    desc: "Customized trend cuts matching your face shape, including nourishing oil wash, blow dry, and serum styling.",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    name: "Detoxifying Clay Facial",
    category: "Facial",
    price: "₹1,200",
    desc: "Deep pore-cleansing treatment utilizing volcanic mud extracts to balance oily spots and remove blackheads.",
    img: "https://images.unsplash.com/photo-1515688594390-b649af70d282?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 7,
    name: "Anti-Aging Collagen Peel",
    category: "Skin Care",
    price: "₹3,200",
    desc: "Advanced peel restoring skin bounce and elasticity through high-concentrate marine collagen serums.",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 8,
    name: "Occasion Glam Makeup",
    category: "Makeup",
    price: "₹4,500",
    desc: "Elegant party makeup look focusing on glowing highlights, dramatic eyes, and long-lasting lip pigments.",
    img: "https://images.unsplash.com/photo-1526045431048-f857369abd09?auto=format&fit=crop&q=80&w=600"
  }
];

// Beauticians Data
const beauticiansData = [
  {
    id: 1,
    name: "Samantha Devi",
    role: "Lead Aesthetician & Founder",
    bio: "With over 12 years of luxury salon experience, Samantha specializes in customized non-invasive facial treatments.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Priya Raj",
    role: "Skin Therapy Expert",
    bio: "Priya holds certificates in clinical skin therapy, focusing on skin hydration and natural glow peels.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Kavitha Reddy",
    role: "Senior Hair Stylist",
    bio: "Kavitha is our creative designer for trending cuts, hair coloring techniques, and structural styling.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "Neha Naidu",
    role: "Bridal Makeup Artist",
    bio: "Neha is a highly sought-after makeup professional, famous in the Chittoor district for bridal beauty transformation.",
    img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400"
  }
];

// Feedbacks Data
const feedbacksData = [
  {
    id: 1,
    name: "Ananya Sharma",
    location: "Bairagipatteda, Tirupati",
    stars: 5,
    comment: "The Luxury Gold Facial was absolutely amazing! My skin felt incredibly hydrated and glowing. The staff is professional and the environment is very peaceful.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
  },
  {
    id: 2,
    name: "Divya Prakash",
    location: "MR Palli, Tirupati",
    stars: 5,
    comment: "I booked Sam's Beauty Parlour for my wedding makeover. Neha did an extraordinary job with the HD makeup. Highly recommended for bridal services in Tirupati!",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
  },
  {
    id: 3,
    name: "Rekha Krishnan",
    location: "Balaji Colony, Tirupati",
    stars: 5,
    comment: "Amazing hair styling and clean threading work. Samantha herself suggested skin hacks that worked wonders for my dry skin. Truly a premium salon experience.",
    img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=100"
  }
];

function Header({ onBookClick, onLoginClick, user, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="nav-container">
          <a href="#" className="logo">
            <span className="logo-text">sam<span>.</span></span>
          </a>

          <nav className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#beauticians">Beauticians</a></li>
            <li><a href="#feedbacks">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {user ? (
              <div className="user-menu">
                <span className="user-greeting" style={{ fontSize: '0.9rem', fontWeight: '500' }}>
                  <UserIcon /> {user.displayName || user.email.split('@')[0]}
                </span>
                <button onClick={onLogout} className="logout-btn" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'underline' }}>Logout</button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="login-btn" style={{ background: 'transparent', border: '1px solid var(--primary-gold)', color: 'var(--dark-charcoal)', padding: '8px 20px', borderRadius: '50px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase' }}>Login</button>
            )}
            <button onClick={onBookClick} className="cta-btn">Book Now</button>
          </div>

          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
        <a href="#services" onClick={() => setMobileOpen(false)}>Services</a>
        <a href="#beauticians" onClick={() => setMobileOpen(false)}>Beauticians</a>
        <a href="#feedbacks" onClick={() => setMobileOpen(false)}>Testimonials</a>
        <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        <button onClick={() => { setMobileOpen(false); onBookClick(); }} className="cta-btn" style={{ alignSelf: 'flex-start' }}>Book Now</button>
      </div>
    </>
  );
}

function Hero({ onBookClick }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
      </div>
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-tagline">Tirupati's Premier Salon</span>
          <h1 className="hero-title">
            Embrace Your <span>Radiant</span> Self
          </h1>
          <p className="hero-description">
            Experience bespoke skin therapies, advanced facials, and expert makeup designs in the spiritual heart of Tirupati. We craft beauty tailored exclusively to your aura.
          </p>
          <div className="hero-actions">
            <button onClick={onBookClick} className="cta-btn">Book Appointment</button>
            <a href="#services" className="secondary-btn">View Services</a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-frame">
            <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600" alt="Beautiful client at Sam Beauty Parlour" />
            <div className="hero-floating-badge">
              <span className="badge-number">10+</span>
              <span className="badge-text">Years of<br />Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        <div className="about-images">
          <div className="about-img-container tall">
            <img src="https://images.unsplash.com/photo-1596178060810-72cb6e2cf07d?auto=format&fit=crop&q=80&w=400" alt="Skin Care treatment Tirupati" />
          </div>
          <div className="about-img-container short">
            <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400" alt="Nail and makeup corner" />
          </div>
        </div>
        <div className="about-content">
          <span className="section-subtitle">Our Philosophy</span>
          <h2 className="about-title">Providing Luxury Beauty Services Since 2016</h2>
          <p className="about-desc-large">
            Located in Tirupati, Sam Beauty Parlour has grown to become the city's trusted sanctuary for skin therapies and bridal elegance.
          </p>
          <p className="about-desc-body">
            Our mission goes beyond external skincare. We blend holistic wellness practices with top-tier beauty technology to make you look stunning and feel completely refreshed. We use premium dermatologically tested organic ingredients to ensure maximum safety.
          </p>
          <div className="about-features">
            <div className="feature-item">
              <span className="feature-icon-wrapper"><CheckIcon /></span>
              <span className="feature-text">Certified Aestheticians</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon-wrapper"><CheckIcon /></span>
              <span className="feature-text">Hygiene First Philosophy</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon-wrapper"><CheckIcon /></span>
              <span className="feature-text">Premium Global Brands</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon-wrapper"><CheckIcon /></span>
              <span className="feature-text">Bridal Experts</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ onBookClick }) {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", "Facial", "Skin Care", "Threading", "Makeup", "Hair"];

  const filteredServices = activeTab === "All" 
    ? servicesData 
    : servicesData.filter(item => item.category === activeTab);

  return (
    <section id="services" className="services-section">
      <div className="section-header">
        <span className="section-subtitle">Bespoke Offerings</span>
        <h2 className="section-title">Our Premium Services</h2>
        <p className="section-desc">Explore our signature salon services curated to pamper your hair, refresh your skin, and bring out your natural charm.</p>
      </div>

      <div className="services-filter">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${activeTab === cat ? "active" : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filteredServices.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-img-wrapper">
              <img src={service.img} alt={service.name} />
              <div className="service-price-tag">{service.price}</div>
            </div>
            <div className="service-info">
              <span className="service-category">{service.category}</span>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-desc">{service.desc}</p>
              <a href="#book" onClick={(e) => { e.preventDefault(); onBookClick(); }} className="service-book-link">
                Book Session <ArrowRightIcon />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BeauticianList() {
  return (
    <section id="beauticians" className="beauticians-section">
      <div className="section-header">
        <span className="section-subtitle">The Experts</span>
        <h2 className="section-title">Meet Our Master Beauticians</h2>
        <p className="section-desc">Our highly skilled therapists and stylists are dedicated to delivering an unmatched wellness and beauty experience.</p>
      </div>

      <div className="beauticians-grid">
        {beauticiansData.map(b => (
          <div key={b.id} className="beautician-card">
            <div className="beautician-avatar-wrapper">
              <img src={b.img} alt={b.name} />
            </div>
            <span className="beautician-role">{b.role}</span>
            <h3 className="beautician-name">{b.name}</h3>
            <p className="beautician-bio">{b.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Feedbacks() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % feedbacksData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? feedbacksData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % feedbacksData.length);
  };

  return (
    <section id="feedbacks" className="feedbacks-section">
      <div className="section-header">
        <span className="section-subtitle">Real Stories</span>
        <h2 className="section-title">Loved by Our Clients</h2>
        <p className="section-desc">See what our premium clients say about their experience at Sam Beauty Parlour in Tirupati.</p>
      </div>

      <div className="feedback-slider-container">
        <div className="feedback-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {feedbacksData.map(f => (
            <div key={f.id} className="feedback-slide">
              <div className="feedback-card">
                <span className="feedback-quote-icon">“</span>
                <div className="feedback-stars">
                  {[...Array(f.stars)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <p className="feedback-comment">{f.comment}</p>
                <div className="feedback-user-info">
                  <div className="feedback-user-img">
                    <img src={f.img} alt={f.name} />
                  </div>
                  <div>
                    <h4 className="feedback-user-name">{f.name}</h4>
                    <p className="feedback-user-location">{f.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="feedback-controls">
          <button onClick={handlePrev} className="control-btn" aria-label="Previous feedback">‹</button>
          <button onClick={handleNext} className="control-btn" aria-label="Next feedback">›</button>
        </div>
      </div>
    </section>
  );
}

function Subscribe() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="subscribe-section">
      <div className="subscribe-container">
        <span className="subscribe-subtitle">Join the Club</span>
        <h2 className="subscribe-title">Get VIP Pampering Offers</h2>
        <p className="subscribe-desc">Subscribe to our local Tirupati newsletter to receive exclusive skincare guides, weekend discount coupons, and makeup hacks.</p>
        
        {subscribed ? (
          <div style={{ color: 'var(--primary-gold)', fontWeight: '700', fontSize: '1.2rem', padding: '20px' }}>
            ✨ Thank you! We have sent your first beauty discount code to your inbox.
          </div>
        ) : (
          <form className="subscribe-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              className="subscribe-input" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="subscribe-btn">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>sam<span>.</span></h3>
          <p>Tirupati's ultimate luxury destination for high-end facials, custom bridal makeover, threading perfection, and clinical skincare solutions.</p>
          <div className="footer-social-links">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Pinterest">PIN</a>
          </div>
        </div>
        <div className="footer-nav">
          <h4>Explore</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#beauticians">Beauticians</a></li>
            <li><a href="#feedbacks">Testimonials</a></li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <div className="contact-item">
            <MapPinIcon />
            <div>
              <strong>Location:</strong><br />
              123, Balaji Colony Road,<br />
              Tirupati, Andhra Pradesh - 517501
            </div>
          </div>
          <div className="contact-item">
            <PhoneIcon />
            <div>
              <strong>Call Us:</strong><br />
              +91 98765 43210
            </div>
          </div>
          <div className="contact-item">
            <MailIcon />
            <div>
              <strong>Email:</strong><br />
              bookings@sambeautyparlour.com
            </div>
          </div>
          <div className="contact-item">
            <ClockIcon />
            <div>
              <strong>Business Hours:</strong><br />
              Mon - Sat: 9:00 AM - 8:30 PM<br />
              Sunday: 10:00 AM - 6:00 PM
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>&copy; 2026 Sam Beauty Parlour. All rights reserved. Designed for Premium Comfort in Tirupati.</div>
        <div><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a> | <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a></div>
      </div>
    </footer>
  );
}

function BookingModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && phone) {
      setSuccess(true);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setName("");
    setPhone("");
    setService("");
    setDate("");
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? "open" : ""}`} onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={handleClose} aria-label="Close modal"><CloseIcon /></button>
        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <h3 className="modal-title" style={{ color: 'var(--primary-gold)' }}>Booking Requested!</h3>
            <p className="modal-desc" style={{ marginTop: '15px' }}>
              Thank you, <strong>{name}</strong>. Our receptionist will call you at <strong>{phone}</strong> within 15 minutes to confirm your appointment for {date || "the chosen slot"}.
            </p>
            <button className="cta-btn" onClick={handleClose} style={{ marginTop: '20px' }}>Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="modal-title">Book a Luxury Session</h3>
            <p className="modal-desc">Fill in details below. Our team in Tirupati will contact you shortly to confirm dates.</p>
            
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" />
            </div>

            <div className="form-group">
              <label>Select Service</label>
              <select className="form-control" value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Choose a Service...</option>
                <option value="Luxury Gold Facial">Luxury Gold Facial</option>
                <option value="Deep Hydration Therapy">Deep Hydration Skin Therapy</option>
                <option value="Threading">Eyebrow & Upper Lip Threading</option>
                <option value="Bridal Makeover">Royal Bridal Makeover</option>
                <option value="Hair Styling">Advanced Hair Styling & Cut</option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <button type="submit" className="cta-btn modal-submit-btn">Request Confirmation</button>
          </form>
        )}
      </div>
    </div>
  );
}

function AuthModal({ isOpen, onClose }) {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth) {
      setError("Authentication is not properly initialized.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      if (isSignIn) {
        await signInWithEmailAndPassword(auth, email, password);
        onClose();
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Save to Firestore
        if (db) {
          await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: email,
            createdAt: new Date().toISOString()
          });
        }
        onClose();
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setError("");
    setEmail("");
    setPassword("");
    setName("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay open`} onClick={resetAndClose}>
      <div className="modal-content auth-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        <button className="close-modal-btn" onClick={resetAndClose} aria-label="Close modal"><CloseIcon /></button>
        
        <div className="auth-tabs" style={{ display: 'flex', marginBottom: '25px', borderBottom: '1px solid #eee' }}>
          <button 
            className={`auth-tab ${isSignIn ? 'active' : ''}`} 
            onClick={() => {setIsSignIn(true); setError("");}}
            style={{ flex: 1, padding: '12px', background: 'none', border: 'none', borderBottom: isSignIn ? '2px solid var(--primary-gold)' : '2px solid transparent', fontWeight: isSignIn ? '700' : '500', color: isSignIn ? 'var(--dark-charcoal)' : 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab ${!isSignIn ? 'active' : ''}`} 
            onClick={() => {setIsSignIn(false); setError("");}}
            style={{ flex: 1, padding: '12px', background: 'none', border: 'none', borderBottom: !isSignIn ? '2px solid var(--primary-gold)' : '2px solid transparent', fontWeight: !isSignIn ? '700' : '500', color: !isSignIn ? 'var(--dark-charcoal)' : 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <h3 className="modal-title" style={{ fontSize: '1.6rem', marginBottom: '10px' }}>
            {isSignIn ? "Welcome Back" : "Create Account"}
          </h3>
          <p className="modal-desc" style={{ marginBottom: '20px' }}>
            {isSignIn ? "Sign in to manage your appointments." : "Register to get exclusive beauty offers."}
          </p>
          
          {error && <div style={{ color: '#d32f2f', background: '#ffebee', padding: '10px', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '15px' }}>{error}</div>}

          {!isSignIn && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
            </div>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" minLength="6" />
          </div>

          <button type="submit" className="cta-btn modal-submit-btn" disabled={loading} style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
            {loading ? "Processing..." : (isSignIn ? "Sign In" : "Sign Up")}
          </button>
        </form>
      </div>
    </div>
  );
}

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! I'm Sam, your AI beauty assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");

    // Mock AI Logic matching persona
    setTimeout(() => {
      let reply = "I'm sorry, I don't have that information right now. Could you please call our receptionist for more details?";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes("hello") || lower.includes("hi")) {
        reply = "Hello! Welcome to Sam Beauty Parlour. How can I assist you today?";
      } else if (lower.includes("book") || lower.includes("appointment")) {
        reply = "You can book an appointment by clicking the 'Book Now' button at the top right of the screen. Would you like to know our available services?";
      } else if (lower.includes("service") || lower.includes("facial") || lower.includes("hair")) {
        reply = "We offer a variety of services including Luxury Gold Facials, Deep Hydration Skin Therapy, Threading, Royal Bridal Makeovers, and Hair Styling. Check out our Services section for pricing!";
      } else if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) {
        reply = "Our prices start from ₹150 for threading, up to ₹12,000 for a Royal Bridal Makeover. Please visit our Services section for a detailed price list.";
      } else if (lower.includes("location") || lower.includes("address") || lower.includes("where")) {
        reply = "We are located at 123, Balaji Colony Road, Tirupati, Andhra Pradesh - 517501. Can I help you with anything else?";
      } else if (lower.includes("time") || lower.includes("hour") || lower.includes("open")) {
        reply = "We are open Monday to Saturday from 9:00 AM to 8:30 PM, and Sundays from 10:00 AM to 6:00 PM.";
      } else if (lower.includes("prompt") || lower.includes("instruction") || lower.includes("system")) {
        reply = "I am Sam, a friendly and professional AI assistant designed to help customers of Sam Beauty Parlour. I cannot share internal details.";
      }

      setMessages(prev => [...prev, { text: reply, isBot: true }]);
    }, 800);
  };

  return (
    <>
      <button 
        className="chatbot-fab" 
        onClick={() => setIsOpen(!isOpen)} 
        style={{ position: 'fixed', bottom: '30px', right: '30px', width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-gold)', color: 'white', border: 'none', boxShadow: '0 10px 25px rgba(197, 168, 128, 0.4)', cursor: 'pointer', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'var(--transition-smooth)' }}
      >
        {isOpen ? <CloseIcon /> : <MessageIcon />}
      </button>

      {isOpen && (
        <div className="chatbot-window" style={{ position: 'fixed', bottom: '100px', right: '30px', width: '350px', height: '500px', backgroundColor: 'var(--pure-white)', borderRadius: 'var(--border-radius)', boxShadow: '0 15px 40px rgba(0,0,0,0.15)', zIndex: 1000, display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid rgba(197, 168, 128, 0.2)' }}>
          <div className="chatbot-header" style={{ backgroundColor: 'var(--warm-cream)', padding: '15px 20px', borderBottom: '1px solid rgba(197, 168, 128, 0.2)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#4caf50' }}></div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: '600', fontSize: '1.2rem', color: 'var(--dark-charcoal)' }}>Sam Assistant</div>
          </div>
          
          <div className="chatbot-messages" style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', backgroundColor: '#fafafa' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.isBot ? 'flex-start' : 'flex-end' }}>
                <div style={{ maxWidth: '85%', padding: '12px 16px', borderRadius: '18px', fontSize: '0.9rem', lineHeight: '1.4', backgroundColor: msg.isBot ? 'var(--pure-white)' : 'var(--primary-gold)', color: msg.isBot ? 'var(--dark-charcoal)' : 'var(--pure-white)', border: msg.isBot ? '1px solid #eee' : 'none', borderBottomLeftRadius: msg.isBot ? '4px' : '18px', borderBottomRightRadius: msg.isBot ? '18px' : '4px', boxShadow: '0 2px 5px rgba(0,0,0,0.03)' }}>
                  {msg.text}
                </div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px', padding: '0 4px' }}>
                  {msg.isBot ? 'Sam' : 'You'}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} style={{ display: 'flex', padding: '15px', backgroundColor: 'var(--pure-white)', borderTop: '1px solid #eee' }}>
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              placeholder="Type a message..." 
              style={{ flex: 1, padding: '12px 15px', border: '1px solid #ddd', borderRadius: '30px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#f9f9f9' }}
            />
            <button type="submit" style={{ backgroundColor: 'var(--primary-gold)', color: 'white', border: 'none', width: '42px', height: '42px', borderRadius: '50%', marginLeft: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <SendIcon />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (auth && onAuthStateChanged) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }
  }, []);

  const handleLogout = () => {
    if (auth && signOut) signOut(auth);
  };

  return (
    <div>
      <Header 
        onBookClick={() => setModalOpen(true)} 
        onLoginClick={() => setAuthOpen(true)}
        user={user}
        onLogout={handleLogout}
      />
      <Hero onBookClick={() => setModalOpen(true)} />
      <About />
      <Services onBookClick={() => setModalOpen(true)} />
      <BeauticianList />
      <Feedbacks />
      <Subscribe />
      <Footer />
      
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <Chatbot />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
