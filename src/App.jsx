import { useState } from 'react';
import './App.css';

function YouTubeIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [formData, setFormData] = useState({
    studentName: '',
    studentClass: 'Class IXth / Xth • Board Booster',
    phone: '',
    message: ''
  });

  const phoneNumber = '9560216449';
  const whatsappNumber = '919560216449';
  const youtubeUrl = 'https://youtube.com/@ambitionstudypointsurajsah921?si=iyHaVecqExRa24fA';

  const courses = [
    {
      id: 1,
      category: 'foundation',
      tag: 'Foundation • Vth – VIIIth',
      title: 'All Subjects Foundation',
      subtitle: 'Zero cramming, pure concept clarity',
      description:
        'Complete NCERT breakdown, weekly micro-tests, and daily doubt-clearing sessions to build rock-solid school fundamentals early.',
      highlights: ['All Subjects', 'NCERT Mastery', 'Weekly Tests', '1-on-1 Doubts'],
      accent: 'purple'
    },
    {
      id: 2,
      category: 'secondary',
      tag: 'Board Prep • IXth & Xth',
      title: 'Class IXth & Xth All Subjects',
      subtitle: 'High-scoring board exam strategy',
      description:
        'Intensive preparation for Maths, Science, English, and Social Science with sample paper drills and personal progress tracking.',
      highlights: ['Mathematics', 'Science', 'English', 'Social Science', 'PYQ Practice'],
      accent: 'cyan'
    },
    {
      id: 3,
      category: 'senior',
      tag: 'Most Popular • IXth – XIIth',
      title: 'Special Stream Batches (XIth & XIIth)',
      subtitle: 'Science • Commerce • Humanities',
      description:
        'Dedicated subject-wise coaching for Physics, Chemistry, Maths, English, Accountancy, Economics, Pol. Science & History.',
      highlights: [
        'Physics',
        'Chemistry',
        'Maths',
        'English',
        'Accountancy',
        'Economics',
        'Pol. Science',
        'History'
      ],
      accent: 'lime'
    }
  ];

  const toppers = [
    {
      name: 'Sunita',
      grade: 'Class XI',
      score: '85%',
      label: 'Aggregate Score',
      tag: '🔥 Top Performer',
      photo: '/sunita.jpeg'
    },
    {
      name: 'Manisha',
      grade: 'Class XII',
      score: '84%',
      label: 'Board Topper',
      tag: '⚡ Board Star',
      photo: '/manisha.jpeg'
    },
    {
      name: 'Aman',
      grade: 'Class X',
      score: '99 / 92',
      label: 'Maths 99 • Science 92',
      tag: '🎯 99 Club',
      photo: '/aman.jpeg'
    },
    {
      name: 'Shubham',
      grade: 'Class X',
      score: '90 / 76',
      label: 'Maths 90 • Science 76',
      tag: '🚀 Merit Squad',
      photo: '/shubham.jpeg'
    }
  ];
  const methodology = [
    {
      num: '01',
      title: 'Systematic Syllabus Roadmap',
      desc: 'Structured chapter-by-chapter coverage well before school & board exams so there is zero last-minute panic.'
    },
    {
      num: '02',
      title: 'Crystal-Clear Fundamentals',
      desc: 'We break down tough concepts from the basics until every formula and theory makes total sense.'
    },
    {
      num: '03',
      title: 'Smart Curriculum for Tough Subjects',
      desc: 'Simplified notes, visual tricks, and exam-focused practice for Physics, Maths & Accountancy.'
    },
    {
      num: '04',
      title: 'Extra Boost for Low Achievers',
      desc: 'Dedicated backup classes and personal tracking so nobody gets left behind in class.'
    },
    {
      num: '05',
      title: '1-on-1 Motivation & Counselling',
      desc: 'Regular mindset & exam-stress counselling by S.K Sir to keep confidence sky-high.'
    }
  ];

  const filteredCourses =
    activeTab === 'all'
      ? courses
      : courses.filter((course) => course.category === activeTab);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hey S.K Sir! 👋%0A*New Demo Class Request — Ambition Study Point*%0A*Name:* ${formData.studentName}%0A*Batch:* ${formData.studentClass}%0A*Phone:* ${formData.phone}%0A*Note:* ${formData.message || 'Want to join the fresh batch!'}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="page-wrapper">
      {/* Ambient Background Glows */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>

      {/* Floating Glass Navbar */}
      <header className="navbar-wrap">
        <nav className="navbar">
          <a href="#" className="brand">
            <img
              src="/logo.png"
              alt="Ambition Study Point Logo"
              className="brand-logo-img"
            />
            <div className="brand-text">
              <strong>AMBITION</strong>
              <span>STUDY POINT</span>
            </div>
          </a>

          <div className="nav-menu">
            <a href="#courses">Batches</a>
            <a href="#results">Wall of Fame</a>
            <a href="#vibe">Why S.K Sir</a>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-yt-link"
            >
              <YouTubeIcon size={18} />
              <span>YouTube</span>
            </a>
          </div>

          <a href="#book-demo" className="cta-pill">
            Book Free Demo ↗
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-left">
            <div className="status-badge">
              <span className="pulse-dot"></span>
              Fresh Batches Live • Class Vth to XIIth
            </div>

            <h1>
              1% Inspiration. <br />
              <span className="gradient-text">99% Preparation.</span> <br />
              100% Results.
            </h1>

            <p className="hero-quote">
              “You Know Better... You Do Better...” — Mentored by{' '}
              <strong>Suraj Kumar (S.K Sir)</strong>
            </p>

            <p className="hero-sub">
              Ditch boring rote-learning. Build real subject confidence with
              simplified concepts, personal attention, and proven board toppers.
            </p>

            <div className="hero-cta-group">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hey%20S.K%20Sir!%20I%20want%20to%20book%20a%20free%20demo%20class%20at%20Ambition%20Study%20Point.`}
                target="_blank"
                rel="noreferrer"
                className="btn-main"
              >
                Chat on WhatsApp 💬
              </a>
              <a href={`tel:${phoneNumber}`} className="btn-glass">
                📞 {phoneNumber}
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-yt"
              >
                <YouTubeIcon size={22} />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Bento Stats Card */}
          <div className="hero-bento">
            <div className="bento-card mentor-card">
              <div className="mentor-top-row">
                <div>
                  <span className="mini-tag">LEAD MENTOR</span>
                  <h3>Suraj Kumar (S.K Sir)</h3>
                  <p>We Develop Confidence Through Knowledge</p>
                </div>
                <div className="mentor-logo-badge">
                  <img src="/logo.png" alt="ASP Logo" />
                </div>
              </div>
              <div className="mentor-contact">M. +91 9560216449</div>
            </div>

            <div className="bento-row">
              <div className="bento-card stat-lime">
                <h4>100%</h4>
                <p>Result Track Record</p>
              </div>
              <div className="bento-card stat-dark">
                <h4>99/100</h4>
                <p>Highest Maths Score</p>
              </div>
            </div>

            <div className="bento-card subjects-ticker-box">
              <span className="mini-tag">CLASSES &amp; STREAMS COVERED</span>
              <div className="mini-tags">
                <span>Vth–Xth All Subjects</span>
                <span>PCM / PCB</span>
                <span>Commerce</span>
                <span>Humanities</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Scrolling Marquee */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>✦ CLASS Vth TO XIIth</span>
          <span>✦ PHYSICS</span>
          <span>✦ CHEMISTRY</span>
          <span>✦ MATHEMATICS</span>
          <span>✦ ACCOUNTANCY</span>
          <span>✦ ECONOMICS</span>
          <span>✦ ENGLISH</span>
          <span>✦ POL. SCIENCE</span>
          <span>✦ HISTORY</span>
          <span>✦ CLASS Vth TO XIIth</span>
          <span>✦ PHYSICS</span>
          <span>✦ CHEMISTRY</span>
          <span>✦ MATHEMATICS</span>
          <span>✦ ACCOUNTANCY</span>
          <span>✦ ECONOMICS</span>
          <span>✦ ENGLISH</span>
          <span>✦ POL. SCIENCE</span>
          <span>✦ HISTORY</span>
        </div>
      </div>

      {/* Courses Section with Filter Tabs */}
      <section id="courses" className="section">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">ACADEMIC TRACKS</span>
              <h2>Pick Your Batch</h2>
            </div>

            <div className="filter-pills">
              <button
                className={activeTab === 'all' ? 'active' : ''}
                onClick={() => setActiveTab('all')}
              >
                All Classes
              </button>
              <button
                className={activeTab === 'foundation' ? 'active' : ''}
                onClick={() => setActiveTab('foundation')}
              >
                Vth–VIIIth
              </button>
              <button
                className={activeTab === 'secondary' ? 'active' : ''}
                onClick={() => setActiveTab('secondary')}
              >
                IXth &amp; Xth
              </button>
              <button
                className={activeTab === 'senior' ? 'active' : ''}
                onClick={() => setActiveTab('senior')}
              >
                XIth &amp; XIIth Special
              </button>
            </div>
          </div>

          <div className="bento-courses">
            {filteredCourses.map((course) => (
              <div key={course.id} className={`track-card accent-${course.accent}`}>
                <span className="track-tag">{course.tag}</span>
                <h3>{course.title}</h3>
                <p className="track-sub">{course.subtitle}</p>
                <p className="track-desc">{course.description}</p>
                <div className="pill-cloud">
                  {course.highlights.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wall of Fame (Toppers) */}
      <section id="results" className="section">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">WALL OF FAME</span>
              <h2>Toppers Who Crushed It</h2>
            </div>
            <p className="section-note">Real students. Real board marks.</p>
          </div>

          <div className="toppers-bento">
            {toppers.map((t) => (
              <div key={t.name} className="achiever-card">
                <div className="achiever-photo-wrap">
                  <img
                    src={t.photo}
                    alt={`${t.name} - Ambition Study Point Topper`}
                    className="achiever-photo"
                  />
                  <span className="badge-overlay">{t.tag}</span>
                </div>
                <div className="big-score">{t.score}</div>
                <h3>{t.name}</h3>
                <p className="grade-line">{t.grade}</p>
                <span className="score-detail">{t.label}</span>
              </div>
            ))}

            {/* Next You Spotlight Card */}
            <a href="#book-demo" className="achiever-card next-you-card">
              <span className="badge-dark">SPOT OPEN</span>
              <div className="plus-icon">+</div>
              <h3>NEXT YOU</h3>
              <p>Your photo &amp; score could be right here next season.</p>
              <span className="join-link">Claim Your Seat →</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bento Methodology Grid */}
      <section id="vibe" className="section">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">THE S.K SIR EDGE</span>
              <h2>How We Teach Differently</h2>
            </div>
          </div>

          <div className="method-bento">
            {methodology.map((m) => (
              <div key={m.num} className="method-card">
                <span className="method-num">{m.num}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Booking Section */}
      <section id="book-demo" className="section">
        <div className="container">
          <div className="booking-box">
            <div className="booking-left">
              <span className="eyebrow">ZERO-PRESSURE TRIAL</span>
              <h2>Try a Free Demo Class First.</h2>
              <p>
                Sit in a live batch, experience S.K Sir’s teaching style, and
                decide for yourself. Direct WhatsApp response within minutes.
              </p>

              <div className="quick-cards">
                <div className="q-item">
                  <span>📞 Direct Call / WhatsApp</span>
                  <strong>+91 9560216449</strong>
                </div>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="q-item yt-quick-card"
                >
                  <div className="yt-badge-pill">
                    <YouTubeIcon size={18} />
                    <span>Official YouTube Channel</span>
                  </div>
                  <strong>@ambitionstudypointsurajsah921 ↗</strong>
                </a>
                <div className="q-item">
                  <span>💳 Easy Fee Payment</span>
                  <strong>PhonePe / UPI &amp; Cash Accepted</strong>
                </div>
              </div>
            </div>

            <form className="modern-form" onSubmit={handleWhatsAppSubmit}>
              <h3>Drop Your Details</h3>

              <div className="input-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="studentName"
                  placeholder="e.g., Aarav Sharma"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Select Class / Stream</label>
                <select
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleChange}
                >
                  <option value="Class Vth to VIIIth • All Subjects">
                    Class Vth to VIIIth • All Subjects
                  </option>
                  <option value="Class IXth / Xth • Board Booster">
                    Class IXth / Xth • Board Booster
                  </option>
                  <option value="Class XIth / XIIth • Science (PCM / PCB)">
                    Class XIth / XIIth • Science (PCM / PCB)
                  </option>
                  <option value="Class XIth / XIIth • Commerce (Accounts / Eco)">
                    Class XIth / XIIth • Commerce (Accounts / Eco)
                  </option>
                  <option value="Class XIth / XIIth • Humanities (Pol. Sci / History)">
                    Class XIth / XIIth • Humanities (Pol. Sci / History)
                  </option>
                </select>
              </div>

              <div className="input-group">
                <label>WhatsApp / Mobile Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Subjects or Timing Note (Optional)</label>
                <input
                  type="text"
                  name="message"
                  placeholder="e.g., Evening batch for Maths & Physics"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="submit-btn">
                Send Straight to WhatsApp 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <img
              src="/logo.png"
              alt="Ambition Study Point"
              className="footer-logo-img"
            />
            <div className="footer-brand">
              <strong>AMBITION STUDY POINT</strong>
              <span>Genius Makes 1% By Inspiration &amp; 99% By Preparation</span>
            </div>
          </div>
          <div className="footer-meta">
            <span>Suraj Kumar (S.K Sir) • +91 9560216449</span>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-yt-btn"
            >
              <YouTubeIcon size={16} />
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;