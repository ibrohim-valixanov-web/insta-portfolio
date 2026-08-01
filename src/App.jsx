import React, { useState, useEffect } from 'react';
import { 
  Home as HomeIcon, 
  User, 
  Cpu, 
  Briefcase, 
  Mail, 
  Moon, 
  Sun, 
  Send, 
  Download, 
  Code, 
  Database, 
  Phone, 
  MapPin, 
  ExternalLink,
  Award,
  Layers,
  Rocket,
  Globe,
  CheckCircle,
  FileText
} from 'lucide-react';
import heroImg from './assets/hero.png';
import vscodeImg from './assets/project-vscode.png';
import tailorImg from './assets/project-tailor.png';
import academicImg from './assets/project-academic.png';
import musicImg from './assets/project-music.png';
import financeImg from './assets/project-finance.png';
import ecommerceImg from './assets/project-ecommerce.png';
import './App.css';

// Brand SVGs since brand icons are deprecated in newer Lucide versions
const GithubIcon = ({ size = 18 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


// Translation dictionary
const translations = {
  en: {
    role: "Full Stack Developer",
    home: "Home",
    about: "About",
    services: "Services",
    portfolio: "Portfolio",
    contact: "Contact",
    welcome: "WELCOME TO MY PORTFOLIO",
    greeting: "Hello, I'm",
    name: "Valixanov Ibrohim",
    description: "I specialize in creating modern, efficient web solutions with cutting-edge technologies. From responsive front-end designs to robust back-end systems.",
    hireMe: "Hire Me",
    downloadCv: "Download CV",
    available: "Available for work",
    projectsDoneCount: "15+",
    projectsDoneLabel: "Projects Done",
    yearsExpCount: "1+",
    yearsExpLabel: "Years Exp",
    happyClientsCount: "10+",
    happyClientsLabel: "Happy Clients",
    aboutTitle: "About Me",
    aboutSub: "A passionate Full Stack Developer focused on building beautiful, functional, and user-centric digital experiences.",
    myJourney: "My Journey",
    journeyText: "Hello! I'm Ibrohim — a Full Stack Developer who loves building products from scratch. I started my journey with HTML/CSS, then moved into JavaScript, React, and finally backend with Node.js & PostgreSQL. I build everything from Telegram bots to enterprise-level web apps.",
    mySkills: "My Skills",
    education: "Education",
    certificates: "Certificates",
    techStack: "Tech Stack",
    myServices: "My Services",
    servicesSub: "I offer professional web development services to bring your digital ideas to life.",
    myPortfolio: "My Portfolio",
    portfolioSub: "Explore my latest projects and see how I bring ideas to life through code.",
    getInTouch: "Get In Touch",
    phone: "PHONE",
    telegram: "TELEGRAM",
    location: "LOCATION",
    connectTitle: "Connect with Me",
    connectSub: "Stay updated by following my social handles.",
    formName: "YOUR NAME",
    formPhone: "PHONE NUMBER",
    formTelegram: "TELEGRAM USERNAME",
    formSubject: "SUBJECT",
    formMessage: "YOUR MESSAGE",
    formPlaceholderMessage: "Tell me about your project...",
    send: "Send Message",
    successMsg: "Thank you! Your message has been sent successfully.",
    errorMsg: "Please fill out all fields correctly.",
    from: "From",
    weeks: "weeks",
    all: "All",
    frontend: "Frontend",
    backend: "Backend",
    fullstack: "Full Stack",
    // Services Details
    feTitle: "Frontend Development",
    feDesc: "Modern, responsive web applications using React and modern JavaScript.",
    beTitle: "Backend Development",
    beDesc: "Robust server-side solutions with Node.js, Express, and database management.",
    tgBotTitle: "Telegram Bot Development",
    tgBotDesc: "Custom Telegram bots with admin panel, database integration and automation features.",
    tgWebAppTitle: "Telegram Web App",
    tgWebAppDesc: "Interactive Telegram Web Apps integrated with bots and backend systems.",
    dbTitle: "Database Design",
    dbDesc: "Efficient database architecture and optimization for scalable applications.",
    fsTitle: "Full Stack Solutions",
    fsDesc: "Complete web solutions including frontend, backend, database, and deployment.",
    // Portfolio Details
    vcTitle: "VC Code Clone",
    vcDesc: "A modern code editor inspired by VS Code with clean UI and responsive design.",
    tailorTitle: "Tailor Shop",
    tailorDesc: "Any products needed for tailoring can be found here.",
    academicTitle: "Academic Journal Management System",
    academicDesc: "Academic journal system with submission, peer review, payments, and RBAC.",
    musicTitle: "Telegram Music Downloader Bot",
    musicDesc: "A Telegram bot to search and download high-quality audio files from YouTube.",
    financeTitle: "Personal Finance Tracker",
    financeDesc: "A clean dashboard for tracking daily expenses, budgets, and savings goals.",
    ecommerceTitle: "E-Commerce Web App",
    ecommerceDesc: "A fully functional e-commerce platform with product catalogs, shopping cart, and Stripe integration."
  },
  uz: {
    role: "Full Stack Dasturchi",
    home: "Bosh sahifa",
    about: "Men haqimda",
    services: "Xizmatlar",
    portfolio: "Portfolio",
    contact: "Aloqa",
    welcome: "PORTFOLIOYIMGA XUSH KELIBSIZ",
    greeting: "Salom, Men",
    name: "Valixanov Ibrohim",
    description: "Zamonaviy va samarali veb-yechimlarni ilg'or texnologiyalar yordamida yaratishga ixtisoslashganman. Moslashuvchan frontend dizaynlardan tortib, mustahkam backend tizimlarigacha.",
    hireMe: "Menga bog'lanish",
    downloadCv: "Yuklab olish CV",
    available: "Ish uchun tayyor",
    projectsDoneCount: "15+",
    projectsDoneLabel: "Loyihalar",
    yearsExpCount: "1+",
    yearsExpLabel: "Tajriba (yil)",
    happyClientsCount: "10+",
    happyClientsLabel: "Mijozlar",
    aboutTitle: "Men haqimda",
    aboutSub: "Go'zal, funksional va foydalanuvchiga yo'naltirilgan raqamli tajribalarni yaratishga intiluvchan Full Stack Dasturchi.",
    myJourney: "Mening yo'lim",
    journeyText: "Salom! Men Ibrohim — noldan mahsulotlar yaratishni yaxshi ko'radigan Full Stack dasturchiman. Sayohatimni HTML/CSS dan boshlab, keyin JavaScript, React va nihoyat Node.js & PostgreSQL bilan backendga o'tdim. Telegram botlardan tortib korporativ darajadagi veb-ilovalargacha hamma narsani quraman.",
    mySkills: "Ko'nikmalarim",
    education: "Ta'lim",
    certificates: "Sertifikatlar",
    techStack: "Texnologiyalar",
    myServices: "Mening Xizmatlarim",
    servicesSub: "Raqamli g'oyalaringizni hayotga tatbiq etish uchun professional veb-ishlab chiqish xizmatlarini taklif etaman.",
    myPortfolio: "Mening Portfoliom",
    portfolioSub: "Mening so'nggi loyihalarim bilan tanishing va kod orqali g'oyalarni qanday jonlantirishimni ko'ring.",
    getInTouch: "Bog'lanish",
    phone: "TELEFON",
    telegram: "TELEGRAM",
    location: "MANZIL",
    connectTitle: "Men bilan ulaning",
    connectSub: "Ijtimoiy tarmoqlarim orqali yangiliklardan xabardor bo'ling.",
    formName: "ISMINGIZ",
    formPhone: "TELEFON RAQAMINGIZ",
    formTelegram: "TELEGRAM FOYDALANUVCHI NOMI",
    formSubject: "MAVZU",
    formMessage: "XABARINGIZ",
    formPlaceholderMessage: "Loyihangiz haqida gapirib bering...",
    send: "Xabarni yuborish",
    successMsg: "Rahmat! Xabaringiz muvaffaqiyatli yuborildi.",
    errorMsg: "Iltimos, barcha maydonlarni to'g'ri to'ldiring.",
    from: "Boshlanishi",
    weeks: "hafta",
    all: "Barchasi",
    frontend: "Frontend",
    backend: "Backend",
    fullstack: "Full Stack",
    // Services Details
    feTitle: "Frontend Dasturlash",
    feDesc: "React va zamonaviy JavaScript-dan foydalangan holda zamonaviy, moslashuvchan veb-ilovalar.",
    beTitle: "Backend Dasturlash",
    beDesc: "Node.js, Express va ma'lumotlar bazasini boshqarish bilan mustahkam server echimlari.",
    tgBotTitle: "Telegram Bot Yaratish",
    tgBotDesc: "Admin panel, ma'lumotlar bazasi integratsiyasi va avtomatlashtirish xususiyatlariga ega maxsus Telegram botlari.",
    tgWebAppTitle: "Telegram Web Ilovasi",
    tgWebAppDesc: "Botlar va backend tizimlari bilan integratsiyalashgan interaktiv Telegram Web ilovalari.",
    dbTitle: "Ma'lumotlar Bazasi Loyihalash",
    dbDesc: "Kengaytiriladigan ilovalar uchun samarali ma'lumotlar bazasi arxitekturasi va optimallashtirish.",
    fsTitle: "Full Stack Yechimlar",
    fsDesc: "Frontend, backend, ma'lumotlar bazasi va serverga joylashtirishni o'z ichiga olgan to'liq veb-yechimlar.",
    // Portfolio Details
    vcTitle: "VS Code Kloni",
    vcDesc: "Toza UI va moslashuvchan dizaynga ega VS Code-dan ilhomlangan zamonaviy kod muharriri.",
    tailorTitle: "Tikuvchilik Do'koni",
    tailorDesc: "Tikuvchilik uchun zarur bo'lgan har qanday mahsulotlarni bu yerdan topish mumkin.",
    academicTitle: "Ilmiy Jurnal Boshqaruv Tizimi",
    academicDesc: "Maqola topshirish, taqriz, to'lovlar va RBAC rollariga ega ilmiy jurnal tizimi.",
    musicTitle: "Telegram Musiqa Yuklovchi Bot",
    musicDesc: "YouTube-dan yuqori sifatli audio fayllarni qidirish va yuklab olish uchun Telegram boti.",
    financeTitle: "Shaxsiy Moliya Nazorati",
    financeDesc: "Kundalik xarajatlar, byudjetlar va jamg'arma maqsadlarini kuzatish uchun toza panel.",
    ecommerceTitle: "E-Kommertsiya Veb Ilovasi",
    ecommerceDesc: "Mahsulotlar katalogi, xarid savatchasi va Stripe to'lov integratsiyasiga ega to'liq elektron tijorat platformasi."
  }
};

// Typing animation hook
const useTypingEffect = (words, typingSpeed = 100, deletingSpeed = 50, delayBetween = 1500) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex % words.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => prev + 1);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetween]);

  return text;
};

// Telegram Custom SVG Logo Component
const TelegramIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    width="18" 
    height="18" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync language
  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  // Set up intersection observer for scroll spy
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'portfolio', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const t = translations[lang];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHireMeClick = () => {
    handleNavClick('contact');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'uz' : 'en');
  };

  return (
    <div className="app-container">
      {/* Background Decorative Blur Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Persistent Left Sidebar */}
      <aside className="sidebar">
        <div className="avatar-wrapper">
          <img src={heroImg} alt="Valixanov Ibrohim" className="avatar" />
        </div>
        
        <div className="profile-info">
          <h2 className="profile-name">{t.name}</h2>
          <span className="profile-title">{t.role}</span>
        </div>

        {/* Social Links */}
        <div className="socials-row">
          <a href="https://t.me/ibrohim_o70" target="_blank" rel="noopener noreferrer" className="social-btn" title="Telegram">
            <TelegramIcon />
          </a>
          <a href="https://instagram.com/ibrohim_valixanov" target="_blank" rel="noopener noreferrer" className="social-btn" title="Instagram">
            <InstagramIcon size={18} />
          </a>
          <a href="https://github.com/ibrohim-valixanov-web" target="_blank" rel="noopener noreferrer" className="social-btn" title="GitHub">
            <GithubIcon size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn" title="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
        </div>

        {/* Navigation Items */}
        <nav className="nav-menu">
          <button 
            onClick={() => handleNavClick('home')} 
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          >
            <HomeIcon size={18} />
            <span>{t.home}</span>
          </button>
          
          <button 
            onClick={() => handleNavClick('about')} 
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
          >
            <User size={18} />
            <span>{t.about}</span>
          </button>

          <button 
            onClick={() => handleNavClick('services')} 
            className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
          >
            <Cpu size={18} />
            <span>{t.services}</span>
          </button>

          <button 
            onClick={() => handleNavClick('portfolio')} 
            className={`nav-item ${activeTab === 'portfolio' ? 'active' : ''}`}
          >
            <Briefcase size={18} />
            <span>{t.portfolio}</span>
          </button>

          <button 
            onClick={() => handleNavClick('contact')} 
            className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`}
          >
            <Mail size={18} />
            <span>{t.contact}</span>
          </button>
        </nav>

        {/* Footer */}
        <footer className="sidebar-footer">
          <p>© 2026 {t.name}</p>
        </footer>
      </aside>

      {/* Main Content Pane */}
      <main className="main-content">
        {/* Floating Controls Header */}
        <div className="header-controls">
          <button onClick={toggleLanguage} className="control-btn lang-btn" title="Switch Language">
            <Globe size={18} style={{ marginRight: '4px' }} />
            <span>{lang === 'en' ? 'UZ' : 'EN'}</span>
          </button>
          <button onClick={toggleTheme} className="control-btn" title="Toggle Theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        {/* Vertical stacked sections (Landing Page Layout) */}
        <div id="home" className="section-wrapper">
          <HomeView t={t} onHireClick={handleHireMeClick} lang={lang} />
        </div>
        
        <div id="about" className="section-wrapper">
          <AboutView t={t} lang={lang} />
        </div>
        
        <div id="services" className="section-wrapper">
          <ServicesView t={t} />
        </div>
        
        <div id="portfolio" className="section-wrapper">
          <PortfolioView t={t} />
        </div>
        
        <div id="contact" className="section-wrapper">
          <ContactView t={t} />
        </div>
      </main>
    </div>
  );
}

/* ==========================================================================
   Section Components
   ========================================================================== */

function HomeView({ t, onHireClick, lang }) {
  const wordsEN = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Telegram Bot Creator"];
  const wordsUZ = ["Frontend Dasturchi", "Backend Dasturchi", "Full Stack Dasturchi", "Telegram Bot Yaratuvchisi"];
  
  const typedText = useTypingEffect(lang === 'uz' ? wordsUZ : wordsEN);

  return (
    <section className="section">
      <div className="home-layout">
        <div>
          <span className="welcome-badge">
            <span role="img" aria-label="wave">👋</span> {t.welcome}
          </span>
          <h1 className="home-name">
            {t.greeting} <br />
            <span className="text-gradient">{t.name}</span>
          </h1>
          <div className="typing-wrapper">
            <span className="typing-cursor">{typedText}</span>
          </div>
          <p className="home-desc">{t.description}</p>
          
          <div className="home-buttons">
            <button onClick={onHireClick} className="btn-primary">
              <span>{t.hireMe}</span>
              <Send size={16} />
            </button>
            <a href="#" className="btn-secondary">
              <Download size={16} />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        </div>

        <div className="home-photo-container">
          <div className="photo-card">
            <img src={heroImg} alt="Isomiddin Xakimdjanov" className="photo-card-img" />
            <div className="status-badge">
              <span className="status-dot"></span>
              <span>{t.available}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="home-stats">
        <div className="stat-item">
          <span className="stat-value">{t.projectsDoneCount}</span>
          <span className="stat-label">{t.projectsDoneLabel}</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{t.yearsExpCount}</span>
          <span className="stat-label">{t.yearsExpLabel}</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{t.happyClientsCount}</span>
          <span className="stat-label">{t.happyClientsLabel}</span>
        </div>
      </div>
    </section>
  );
}

function AboutView({ t, lang }) {
  const skillsData = [
    { name: "React.js & JavaScript", percent: 90, color: "var(--primary)" },
    { name: "HTML5 & CSS3 / Tailwind", percent: 95, color: "#ec4899" },
    { name: "Node.js & Express.js", percent: 92, color: "#14b8a6" },
    { name: "REST API Development", percent: 95, color: "#8b5cf6" },
    { name: "PostgreSQL & MongoDB", percent: 88, color: "#3b82f6" },
    { name: "JWT & Auth Security", percent: 93, color: "#ef4444" }
  ];

  const educationData = [
    {
      year: "2024 - 2025",
      title: lang === 'uz' ? "Full Stack Dasturlash" : "Full Stack Development",
      school: "Algoritm IT Center",
      desc: lang === 'uz' 
        ? "Intensiv full-stack o'quv kursi: React, Node.js, PostgreSQL, REST API, DevOps, jamoaviy ishlash." 
        : "Intensive full-stack bootcamp: React, Node.js, PostgreSQL, REST API, DevOps, team projects."
    },
    {
      year: "2022 - 2024",
      title: lang === 'uz' ? "Mustaqil Kompyuter Ilmlari" : "Self-taught Computer Science",
      school: lang === 'uz' ? "Onlayn Kurslar va Amaliyot" : "Online Courses & Practice",
      desc: lang === 'uz' 
        ? "Algoritmlar, ma'lumotlar tuzilmalari, ob'ektga yo'naltirilgan dasturlash, veb standartlari va tizim arxitekturasi."
        : "Algorithms, data structures, OOP, web standards, and system architecture design."
    }
  ];

  const techStack = [
    "React", "Node.js", "JavaScript", "PostgreSQL", "Express.js", 
    "Tailwind CSS", "MongoDB", "Git & GitHub", "Figma", 
    "Docker", "Telegram Bot API", "REST API"
  ];

  return (
    <section className="section">
      <div className="section-header-center">
        <h2 className="section-title text-gradient">{t.aboutTitle}</h2>
      </div>
      
      <p className="about-top-desc">{t.aboutSub}</p>

      <div className="about-grid">
        {/* Left Column: Journey and Skills */}
        <div className="about-col">
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} style={{ color: 'var(--primary)' }} />
              {t.myJourney}
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-muted)' }}>{t.journeyText}</p>
          </div>

          <div className="glass-card">
            <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={18} style={{ color: 'var(--secondary)' }} />
              {t.mySkills}
            </h3>
            <div className="skills-list">
              {skillsData.map((skill, idx) => (
                <div key={idx} className="skill-row">
                  <div className="skill-header">
                    <span>{skill.name}</span>
                    <span>{skill.percent}%</span>
                  </div>
                  <div className="skill-track">
                    <div className="skill-bar" style={{ width: `${skill.percent}%`, backgroundColor: skill.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Education and Badges */}
        <div className="about-col">
          <div className="glass-card">
            <h3 style={{ fontSize: '18px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={18} style={{ color: 'var(--primary)' }} />
              {t.education}
            </h3>
            <div className="timeline">
              {educationData.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  <span className="timeline-dot"></span>
                  <div style={{ paddingLeft: '10px' }}>
                    <span className="timeline-year">{edu.year}</span>
                    <h4 className="timeline-title">{edu.title}</h4>
                    <h5 className="timeline-school">{edu.school}</h5>
                    <p className="timeline-desc">{edu.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Stats and Tech Stack */}
          <div className="about-mini-stats">
            <div className="glass-card mini-stat-card">
              <span className="mini-stat-icon"><Award size={20} /></span>
              <span className="mini-stat-val">8+</span>
              <span className="mini-stat-lbl">{t.certificates}</span>
            </div>
            <div className="glass-card mini-stat-card">
              <span className="mini-stat-icon"><Briefcase size={20} /></span>
              <span className="mini-stat-val">15+</span>
              <span className="mini-stat-lbl">{t.projectsDoneLabel}</span>
            </div>
            <div className="glass-card mini-stat-card">
              <span className="mini-stat-icon"><User size={20} /></span>
              <span className="mini-stat-val">1+</span>
              <span className="mini-stat-lbl">{t.yearsExpLabel}</span>
            </div>
          </div>

          <div className="glass-card">
            <h3 style={{ fontSize: '18px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={18} style={{ color: 'var(--primary)' }} />
              {t.techStack}
            </h3>
            <div className="tech-badges-list">
              {techStack.map((tech, idx) => (
                <span key={idx} className="tech-pill">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesView({ t }) {
  const servicesList = [
    {
      title: t.feTitle,
      icon: <Code size={22} />,
      desc: t.feDesc,
      tags: ["React.js", "JavaScript", "Tailwind"],
      price: "$500",
      time: "1-2"
    },
    {
      title: t.beTitle,
      icon: <Database size={22} />,
      desc: t.beDesc,
      tags: ["Node.js", "PostgreSQL", "REST API"],
      price: "$700",
      time: "1.5-2"
    },
    {
      title: t.tgBotTitle,
      icon: <Send size={22} />,
      desc: t.tgBotDesc,
      tags: ["Node.js", "Telegram Bot API", "Webhooks"],
      price: "$300",
      time: "1-2"
    },
    {
      title: t.tgWebAppTitle,
      icon: <Globe size={22} />,
      desc: t.tgWebAppDesc,
      tags: ["React.js", "Telegram WebApp API", "Express"],
      price: "$600",
      time: "1-2"
    },
    {
      title: t.dbTitle,
      icon: <Layers size={22} />,
      desc: t.dbDesc,
      tags: ["PostgreSQL", "MongoDB", "Optimization"],
      price: "$300",
      time: "1-2"
    },
    {
      title: t.fsTitle,
      icon: <Rocket size={22} />,
      desc: t.fsDesc,
      tags: ["React", "Node.js", "DevOps"],
      price: "$1200",
      time: "2-3"
    }
  ];

  return (
    <section className="section">
      <div className="section-header-center">
        <h2 className="section-title text-gradient">{t.myServices}</h2>
        <p className="section-subtitle">{t.servicesSub}</p>
      </div>

      <div className="services-grid">
        {servicesList.map((service, idx) => (
          <div key={idx} className="glass-card service-card">
            <div className="service-icon-wrapper">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
            <div className="service-tags">
              {service.tags.map((tag, sIdx) => (
                <span key={sIdx} className="service-tag">{tag}</span>
              ))}
            </div>
            <div className="service-footer">
              <span className="service-price">{t.from} {service.price}</span>
              <span className="service-time">
                <FileText size={13} />
                <span>{service.time} {t.weeks}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PortfolioView({ t }) {
  const [filter, setFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      title: t.vcTitle,
      desc: t.vcDesc,
      category: "frontend",
      tags: ["Html", "JavaScript", "CSS"],
      featured: true,
      demoLink: "https://example.com/demo1",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: vscodeImg
    },
    {
      id: 2,
      title: t.tailorTitle,
      desc: t.tailorDesc,
      category: "fullstack",
      tags: ["React", "Node.js", "Tailwind"],
      featured: false,
      demoLink: "https://example.com/demo2",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: tailorImg
    },
    {
      id: 3,
      title: t.academicTitle,
      desc: t.academicDesc,
      category: "backend",
      tags: ["Node.js", "Express", "PostgreSQL", "JWT"],
      featured: false,
      demoLink: "https://example.com/demo3",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: academicImg
    },
    {
      id: 4,
      title: t.musicTitle,
      desc: t.musicDesc,
      category: "backend",
      tags: ["Node.js", "GrammY", "YouTube API"],
      featured: false,
      demoLink: "https://example.com/demo4",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: musicImg
    },
    {
      id: 5,
      title: t.financeTitle,
      desc: t.financeDesc,
      category: "frontend",
      tags: ["React", "Chart.js", "LocalStorage"],
      featured: false,
      demoLink: "https://example.com/demo5",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: financeImg
    },
    {
      id: 6,
      title: t.ecommerceTitle,
      desc: t.ecommerceDesc,
      category: "fullstack",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      featured: false,
      demoLink: "https://example.com/demo6",
      codeLink: "https://github.com/ibrohim-valixanov-web",
      image: ecommerceImg
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section className="section">
      <div className="section-header-center">
        <h2 className="section-title text-gradient">{t.myPortfolio}</h2>
        <p className="section-subtitle">{t.portfolioSub}</p>
      </div>

      {/* Filter Tabs */}
      <div className="portfolio-filter-bar">
        <button 
          onClick={() => setFilter('all')} 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          {t.all}
        </button>
        <button 
          onClick={() => setFilter('frontend')} 
          className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`}
        >
          {t.frontend}
        </button>
        <button 
          onClick={() => setFilter('backend')} 
          className={`filter-btn ${filter === 'backend' ? 'active' : ''}`}
        >
          {t.backend}
        </button>
        <button 
          onClick={() => setFilter('fullstack')} 
          className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`}
        >
          {t.fullstack}
        </button>
      </div>

      {/* Projects Grid */}
      <div className="portfolio-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="glass-card portfolio-card">
            <div className="project-img-wrapper">
              {project.featured && <span className="project-featured-badge">Featured</span>}
              <img src={project.image} alt={project.title} className="project-img" />
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <GithubIcon size={14} />
                  <span>Code</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Sub-component to render clean modern SVG mockups instead of placeholders
function ProjectMockup({ type }) {
  if (type === 'editor') {
    // VC Code Clone
    return (
      <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="200" fill="#1e1e1e" />
        <rect x="0" y="0" width="45" height="200" fill="#252526" />
        {/* Sidebar Icons */}
        <rect x="15" y="15" width="15" height="15" rx="3" fill="#858585" opacity="0.8" />
        <rect x="15" y="45" width="15" height="15" rx="3" fill="#858585" opacity="0.3" />
        <rect x="15" y="75" width="15" height="15" rx="3" fill="#858585" opacity="0.3" />
        {/* Code editor mock lines */}
        <rect x="60" y="20" width="80" height="10" rx="3" fill="#6a9955" />
        <rect x="60" y="40" width="40" height="10" rx="3" fill="#569cd6" />
        <rect x="105" y="40" width="55" height="10" rx="3" fill="#9cdcfe" />
        <rect x="60" y="60" width="120" height="10" rx="3" fill="#ce9178" />
        <rect x="80" y="80" width="60" height="10" rx="3" fill="#dcdcaa" />
        <rect x="145" y="80" width="40" height="10" rx="3" fill="#4fc1ff" />
        <rect x="80" y="100" width="140" height="10" rx="3" fill="#ce9178" />
        <rect x="60" y="120" width="30" height="10" rx="3" fill="#c586c0" />
        {/* Terminal block */}
        <rect x="60" y="150" width="225" height="40" rx="5" fill="#181818" />
        <rect x="70" y="160" width="8" height="8" rx="4" fill="#10b981" />
        <rect x="85" y="161" width="100" height="6" rx="3" fill="#858585" opacity="0.6" />
      </svg>
    );
  }
  
  if (type === 'shop') {
    // Tailor Shop
    return (
      <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="200" fill="#fdfbf7" />
        {/* Stylized scissors & sewing machine vectors with nice brown/gold colors */}
        <circle cx="150" cy="90" r="55" fill="#fef3c7" />
        <path d="M120 85C120 76.7157 126.716 70 135 70H165C173.284 70 180 76.7157 180 85V110H120V85Z" fill="#d97706" />
        <circle cx="135" cy="115" r="10" fill="#78350f" />
        <circle cx="165" cy="115" r="10" fill="#78350f" />
        <line x1="120" y1="100" x2="180" y2="100" stroke="#f59e0b" strokeWidth="2" />
        <text x="150" y="165" fill="#78350f" fontFamily="sans-serif" fontSize="14" fontWeight="bold" textAnchor="middle">Tailor Shop Namangan</text>
      </svg>
    );
  }

  if (type === 'api') {
    // Swagger API
    return (
      <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="200" fill="#1a1a1a" />
        <rect x="15" y="15" width="270" height="35" rx="6" fill="#2d2d2d" />
        <circle cx="35" cy="32" r="6" fill="#10b981" />
        <rect x="52" y="27" width="16" height="10" rx="2" fill="#10b981" />
        <rect x="78" y="29" width="120" height="6" rx="3" fill="#ffffff" opacity="0.8" />
        
        <rect x="15" y="60" width="270" height="35" rx="6" fill="#2d2d2d" />
        <circle cx="35" cy="77" r="6" fill="#3b82f6" />
        <rect x="52" y="72" width="16" height="10" rx="2" fill="#3b82f6" />
        <rect x="78" y="74" width="90" height="6" rx="3" fill="#ffffff" opacity="0.8" />

        <rect x="15" y="105" width="270" height="35" rx="6" fill="#2d2d2d" />
        <circle cx="35" cy="122" r="6" fill="#ef4444" />
        <rect x="52" y="117" width="16" height="10" rx="2" fill="#ef4444" />
        <rect x="78" y="119" width="140" height="6" rx="3" fill="#ffffff" opacity="0.8" />
        
        <rect x="15" y="150" width="270" height="35" rx="6" fill="#2d2d2d" />
        <circle cx="35" cy="167" r="6" fill="#f59e0b" />
        <rect x="52" y="162" width="16" height="10" rx="2" fill="#f59e0b" />
        <rect x="78" y="164" width="70" height="6" rx="3" fill="#ffffff" opacity="0.8" />
      </svg>
    );
  }

  if (type === 'telegram') {
    // Telegram Bot UI
    return (
      <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="200" fill="#182533" />
        <rect x="0" y="0" width="300" height="30" fill="#202b36" />
        <circle cx="20" cy="15" r="7" fill="#54b3ea" />
        <rect x="35" y="11" width="110" height="8" rx="4" fill="#ffffff" opacity="0.8" />
        
        {/* Chat message bubbles */}
        <rect x="15" y="45" width="160" height="36" rx="10" fill="#202b36" />
        <rect x="25" y="53" width="140" height="6" rx="3" fill="#858585" opacity="0.6" />
        <rect x="25" y="65" width="90" height="6" rx="3" fill="#858585" opacity="0.4" />

        <rect x="105" y="93" width="180" height="50" rx="10" fill="#2b5278" />
        <rect x="115" y="102" width="160" height="6" rx="3" fill="#ffffff" opacity="0.8" />
        <rect x="115" y="114" width="130" height="6" rx="3" fill="#ffffff" opacity="0.8" />
        <rect x="115" y="126" width="60" height="6" rx="3" fill="#ffffff" opacity="0.5" />

        <rect x="15" y="155" width="130" height="28" rx="10" fill="#202b36" />
        <rect x="25" y="166" width="100" height="6" rx="3" fill="#858585" opacity="0.6" />
      </svg>
    );
  }

  if (type === 'finance') {
    // Personal Finance Tracker Charts
    return (
      <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="200" fill="#ffffff" />
        {/* Grid backgrounds */}
        <line x1="20" y1="140" x2="280" y2="140" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="20" y1="100" x2="280" y2="100" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="20" y1="60" x2="280" y2="60" stroke="#e2e8f0" strokeWidth="1" />
        
        {/* Bars */}
        <rect x="40" y="80" width="22" height="60" rx="4" fill="#3b82f6" />
        <rect x="80" y="50" width="22" height="90" rx="4" fill="#10b981" />
        <rect x="120" y="95" width="22" height="45" rx="4" fill="#ec4899" />
        <rect x="160" y="30" width="22" height="110" rx="4" fill="#8b5cf6" />
        <rect x="200" y="70" width="22" height="70" rx="4" fill="#f59e0b" />
        <rect x="240" y="40" width="22" height="100" rx="4" fill="#06b6d4" />
      </svg>
    );
  }

  // E-Commerce
  return (
    <svg className="project-img" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="200" fill="#f8fafc" />
      <rect x="15" y="15" width="76" height="76" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      <rect x="27" y="27" width="52" height="52" rx="4" fill="#ec4899" opacity="0.1" />
      <rect x="27" y="105" width="60" height="8" rx="4" fill="#0f172a" />
      <rect x="27" y="120" width="40" height="6" rx="3" fill="#64748b" />
      
      <rect x="109" y="15" width="76" height="76" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      <rect x="121" y="27" width="52" height="52" rx="4" fill="#3b82f6" opacity="0.1" />
      <rect x="121" y="105" width="60" height="8" rx="4" fill="#0f172a" />
      <rect x="121" y="120" width="40" height="6" rx="3" fill="#64748b" />

      <rect x="203" y="15" width="76" height="76" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      <rect x="215" y="27" width="52" height="52" rx="4" fill="#10b981" opacity="0.1" />
      <rect x="215" y="105" width="60" height="8" rx="4" fill="#0f172a" />
      <rect x="215" y="120" width="40" height="6" rx="3" fill="#64748b" />
      
      {/* Checkout card floating */}
      <rect x="60" y="145" width="180" height="40" rx="10" fill="#0f172a" />
      <rect x="80" y="162" width="60" height="6" rx="3" fill="#ffffff" opacity="0.8" />
      <rect x="180" y="158" width="44" height="14" rx="4" fill="#10b981" />
    </svg>
  );
}

function ContactView({ t }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    telegram: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState(null); // 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus(null), 3000);
      return;
    }
    
    // Simulate successful form submission
    setStatus('success');
    setFormData({
      name: '',
      phone: '',
      telegram: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section className="section">
      <div className="section-header-center">
        <h2 className="section-title text-gradient">{t.getInTouch}</h2>
      </div>

      <div className="contact-layout">
        {/* Left Column: Contact Cards */}
        <div className="contact-info-col">
          <div className="glass-card contact-info-item">
            <div className="contact-info-icon">
              <Phone size={20} />
            </div>
            <div className="contact-info-content">
              <span className="contact-info-label">{t.phone}</span>
              <a href="tel:+998947457778" className="contact-info-value">+998 94 745 7778</a>
            </div>
          </div>

          <div className="glass-card contact-info-item">
            <div className="contact-info-icon">
              <TelegramIcon />
            </div>
            <div className="contact-info-content">
              <span className="contact-info-label">{t.telegram}</span>
              <a href="https://t.me/ibrohim_o70" target="_blank" rel="noopener noreferrer" className="contact-info-value">@ibrohim_o70</a>
            </div>
          </div>

          <div className="glass-card contact-info-item">
            <div className="contact-info-icon">
              <MapPin size={20} />
            </div>
            <div className="contact-info-content">
              <span className="contact-info-label">{t.location}</span>
              <span className="contact-info-value">Namangan, Uzbekistan</span>
            </div>
          </div>

          {/* Connect Card */}
          <div className="connect-card">
            <h3>{t.connectTitle}</h3>
            <p>{t.connectSub}</p>
            <div className="connect-socials">
              <a href="https://t.me/ibrohim_o70" target="_blank" rel="noopener noreferrer" className="social-btn">
                <TelegramIcon />
              </a>
              <a href="https://instagram.com/ibrohim_valixanov" target="_blank" rel="noopener noreferrer" className="social-btn">
                <InstagramIcon size={18} />
              </a>
              <a href="https://github.com/ibrohim-valixanov-web" target="_blank" rel="noopener noreferrer" className="social-btn">
                <GithubIcon size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn">
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="glass-card contact-form-card">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">{t.formName}</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="Ibrohim V." 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.formPhone}</label>
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  placeholder="+998 90..." 
                  className="form-input" 
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">{t.formTelegram}</label>
                <input 
                  type="text" 
                  name="telegram" 
                  value={formData.telegram} 
                  onChange={handleChange} 
                  placeholder="@username" 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.formSubject}</label>
                <input 
                  type="text" 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  placeholder="Project Inquiry" 
                  className="form-input" 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t.formMessage}</label>
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                placeholder={t.formPlaceholderMessage} 
                className="form-textarea" 
              />
            </div>

            <button type="submit" className="btn-primary submit-btn">
              <span>{t.send}</span>
              <Send size={16} />
            </button>

            {status === 'success' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', marginTop: '12px', fontSize: '14px', fontWeight: '500' }}>
                <CheckCircle size={16} />
                <span>{t.successMsg}</span>
              </div>
            )}
            {status === 'error' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', marginTop: '12px', fontSize: '14px', fontWeight: '500' }}>
                <span>⚠️ {t.errorMsg}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default App;
