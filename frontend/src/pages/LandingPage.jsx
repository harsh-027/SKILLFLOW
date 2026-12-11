import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Github,
  LayoutGrid,
  Menu,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Footer from "@/components/Footer";
import LoginModal from "@/components/auth/LoginModal";
import RegisterModal from "@/components/auth/RegisterModal";
import SkillFlowMark from "@/components/landing/SkillFlowMark";
import { FaqsSection } from "../../components/faqs-page";
import "./LandingPage.css";
import "@fontsource-variable/inter";

const benefits = [
  {
    icon: Sparkles,
    text: "Learn directly from people who know the skills you want to build. Go beyond traditional courses.",
  },
  {
    icon: LayoutGrid,
    text: "Share what you know and learn something new in return through peer-to-peer skill exchanges.",
  },
  {
    icon: Users,
    text: "Find study partners, exchange ideas, and grow together through discussion and collaboration.",
  },
];

const popularSkills = [
  { icon: "https://cdn.iconscout.com/icon/free/png-512/free-web-development-icon-svg-download-png-3863123.png", provider: "iconscout", label: "Web development", highlighted: true },
  { icon: "https://img.icons8.com/?id=2799&format=png&size=64", provider: "icons8", label: "Design" },
  { icon: "https://cdn.iconscout.com/icon/free/png-512/free-photography-icon-svg-download-png-11490830.png", provider: "iconscout", label: "Photography" },
  { icon: "https://img.icons8.com/?id=25628&format=png&size=64", provider: "icons8", label: "Languages", highlighted: true },
  { icon: "https://cdn.iconscout.com/icon/free/png-512/free-writing-icon-svg-download-png-9667845.png", provider: "iconscout", label: "Writing" },
  { icon: "https://img.icons8.com/?id=123374&format=png&size=64", provider: "icons8", label: "Data science" },
  { icon: "https://cdn.iconscout.com/icon/free/png-512/free-music-icon-svg-download-png-1338659.png", provider: "iconscout", label: "Music", highlighted: true },
  { icon: "https://img.icons8.com/?id=5491&format=png&size=64", provider: "icons8", label: "Public speaking", highlighted: true },
  { icon: "https://img.icons8.com/?id=11645&format=png&size=64", provider: "icons8", label: "Mathematics" },
  { icon: "https://img.icons8.com/?id=61551&format=png&size=64", provider: "icons8", label: "Marketing" },
  { icon: "https://img.icons8.com/?id=15001&format=png&size=64", provider: "icons8", label: "Video editing", highlighted: true },
  { icon: "https://img.icons8.com/?id=11240&format=png&size=64", provider: "icons8", label: "Coding" },
  { icon: "https://cdn.iconscout.com/icon/free/png-512/free-vector-illustration-icon-svg-download-png-1623539.png", provider: "iconscout", label: "Illustration" },
  { icon: "https://img.icons8.com/?id=OzvsjhXE24ws&format=png&size=64", provider: "icons8", label: "Study skills", highlighted: true },
];

const productNavigation = [
  "Explore learners",
  "My profile",
  "Skill exchanges",
  "Community",
  "Messages",
  "Requests",
  "Reviews",
  "AI",
  "Study Planner",
];

function ProductProfile({ name, portrait, teaches, learns, tone }) {
  return (
    <article className={`landing-product-profile landing-product-profile-${tone}`}>
      <div className="landing-product-profile-banner" />
      <img className="landing-product-avatar" src={portrait} alt={`${name}, example learner`} />
      <div className="landing-product-profile-copy">
        <h4>{name}</h4>
        <p>Example learner · Skills &amp; interests</p>
      </div>
      <div className="landing-product-profile-skills">
        <span className="landing-skill-chip landing-skill-chip-blue">Teaches {teaches}</span>
        <span className="landing-skill-chip">{learns}</span>
      </div>
      <Link to="/users" className="landing-product-action">
        View profile
      </Link>
    </article>
  );
}

function LandingPage() {
  const { user, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeLogin = useCallback(() => setIsLoginOpen(false), []);
  const closeRegister = useCallback(() => setIsRegisterOpen(false), []);
  const openRegisterFromLogin = useCallback(() => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  }, []);
  const openLoginFromRegister = useCallback(() => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  }, []);
  const openPrimary = () => (user ? navigate("/home") : setIsRegisterOpen(true));
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const requestedModal = location.state?.authModal;
    if (requestedModal === "login") setIsLoginOpen(true);
    if (requestedModal === "register") setIsRegisterOpen(true);
    if (requestedModal) navigate("/", { replace: true, state: {} });
  }, [location.state, navigate]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div id="top" className="skillflow-landing">
      <header className="landing-navigation">
        <div className="landing-navigation-inner">
          <Link to="/" className="landing-brand" aria-label="SkillFlow home">
            <SkillFlowMark className="landing-brand-mark" />
            <span>SkillFlow</span>
          </Link>

          <nav
            className={`landing-main-nav${isMobileMenuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#features" onClick={closeMobileMenu}>Features</a>
            <a href="#explore-skills" onClick={closeMobileMenu}>Explore</a>
            <a href="#community" onClick={closeMobileMenu}>Community</a>
            <a href="#how-it-works" onClick={closeMobileMenu}>How it works</a>
          </nav>

          <div className="landing-navigation-actions">
            <a
              href="https://github.com/harsh-027/SKILLFLOW"
              target="_blank"
              rel="noreferrer"
              className="landing-github-link"
              aria-label="SkillFlow on GitHub"
              title="SkillFlow on GitHub"
            >
              <Github size={20} />
            </a>
            {user ? (
              <>
                <Link to="/home" className="landing-nav-text">Workspace</Link>
                <button type="button" className="landing-nav-text" onClick={() => void logout()}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="landing-nav-text"
                  onClick={() => setIsLoginOpen(true)}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  className="landing-nav-join"
                  onClick={openPrimary}
                >
                  Join now
                </button>
              </>
            )}
            <button
              type="button"
              className="landing-menu-toggle"
              aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="landing-hero-content">
            <div className="landing-hero-mark" aria-hidden="true">
              <SkillFlowMark />
            </div>
            <h1 id="landing-title">
              <span>Learn. Share. Grow.</span>
              <span className="landing-hero-title-muted">with each other.</span>
            </h1>
            <p>
              Discover learning partners, exchange skills, and grow with a community of curious minds.
            </p>
            <button type="button" className="landing-primary-button" onClick={openPrimary}>
              Join SkillFlow
            </button>
          </div>

          <div className="landing-hero-floats" aria-label="Ways to learn together">
            <aside className="landing-float-card landing-note-card">
              <strong>A skill for a skill.</strong>
              <p>You know design.<br />They know Python.</p>
              <p>Learn from each other.</p>
            </aside>

            <aside className="landing-float-card landing-exchange-card">
              <h2>Skill exchange</h2>
              <span className="landing-exchange-pill">Design ↔ Python</span>
              <p>Find someone who can teach what you want to learn.</p>
              <span className="landing-connect-pill">Connect &amp; learn</span>
            </aside>

            <aside className="landing-float-card landing-learner-card">
              <img src="/assets/I1.jpg" alt="" />
              <div>
                <strong>Maya</strong>
                <span>Interests &amp; expertise</span>
              </div>
              <span className="landing-skill-chip landing-skill-chip-blue">Teaches design</span>
              <span className="landing-skill-chip">Learning Python</span>
            </aside>

            <aside className="landing-float-card landing-conversation-card">
              <h2>Learning is a conversation</h2>
              <p>Share an idea. Ask a question.<br />Find a new perspective.</p>
              <div><span>Posts</span><span>Discussions</span></div>
            </aside>
          </div>
        </section>

        <section className="landing-solutions" aria-labelledby="solutions-title">
          <div className="landing-section-heading">
            <span className="landing-section-pill">Why SkillFlow</span>
            <h2 id="solutions-title">Your next skill starts<br />with a connection</h2>
          </div>

          <div className="landing-benefits">
            {benefits.map(({ icon: Icon, text }) => (
              <div className="landing-benefit" key={text}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className="landing-product-frame">
            <div className="landing-product-window">
              <div className="landing-product-topbar">
                <strong>SkillFlow</strong>
                <span>Product preview · Explore your learning community</span>
              </div>
              <div className="landing-product-body">
                <nav className="landing-product-navigation" aria-label="Product preview">
                  {productNavigation.map((item, index) => (
                    <span className={index === 0 ? "is-active" : ""} key={item}>{item}</span>
                  ))}
                </nav>

                <div className="landing-product-content">
                  <h3>Find your next learning partner</h3>
                  <p className="landing-product-intro">Meet people who can teach what you want to learn.</p>
                  <div className="landing-product-profiles">
                    <ProductProfile
                      name="Maya"
                      portrait="/assets/I1.jpg"
                      teaches="Design"
                      learns="Learning Python"
                      tone="maya"
                    />
                    <ProductProfile
                      name="Alex"
                      portrait="/assets/I2.jpg"
                      teaches="Python"
                      learns="Learning Photography"
                      tone="alex"
                    />
                  </div>
                  <div className="landing-product-secondary">
                    <article className="landing-product-summary">
                      <h4>Your skill exchanges</h4>
                      <strong>Design ↔ Python</strong>
                      <p>Discuss goals and learning opportunities.</p>
                      <Link to="/requests">Manage requests</Link>
                    </article>
                    <article className="landing-product-summary" id="community">
                      <h4>From the community</h4>
                      <strong>What helped you learn your first skill?</strong>
                      <p>Share your experience and join the discussion.</p>
                      <Link to="/community">Join the conversation</Link>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-features" id="features" aria-labelledby="features-title">
          <div className="landing-section-heading">
            <span className="landing-section-pill">Features</span>
            <h2 id="features-title">Everything for learning together</h2>
            <p>Find your people. Share your knowledge. Build new skills.</p>
          </div>

          <div className="landing-feature-top-grid">
            <article className="landing-feature-card landing-profile-feature">
              <div className="landing-feature-profile-preview">
                <div className="landing-feature-profile-banner" />
                <img src="/assets/I1.jpg" alt="Maya, SkillFlow learner" />
                <h3>Maya</h3>
                <p>Show what makes you, you.</p>
                <div className="landing-profile-tags">
                  <span>Skills</span><span>Interests</span><span>Expertise</span>
                </div>
                <p className="landing-feature-preview-note">Explore profiles. Find common ground.</p>
              </div>
              <h3>Profiles &amp; discovery</h3>
              <p>Showcase your skills, interests, and expertise.<br />Explore profiles and find your next learning partner.</p>
            </article>

            <article className="landing-feature-card landing-planner-feature">
              <img
                className="landing-planner-icon"
                src="/assets/ai_btn.jpg"
                alt=""
                aria-hidden="true"
              />
              <div className="landing-planner-preview">
                <h3>Your learning space</h3>
                <div className="landing-preview-tags"><span>Study Planner</span><span>AI</span></div>
                <h4>Keep learning in view</h4>
                <p>A dedicated place for study planning<br />alongside a dedicated AI area.</p>
                <Link to="/study-planner">Part of your SkillFlow experience</Link>
              </div>
              <h3>AI &amp; Study Planner</h3>
              <p>Explore dedicated AI and Study Planner areas<br />alongside your peer-learning journey.</p>
            </article>
          </div>

          <div className="landing-feature-bottom-grid">
            <article className="landing-feature-card landing-community-feature">
              <div className="landing-community-copy">
                <img
                  className="landing-community-icon"
                  src="https://cdn3d.iconscout.com/3d/free/thumb/free-square-buble-chat-3d-icon-png-download-8492324.png"
                  alt=""
                  aria-hidden="true"
                />
                <span aria-hidden="true">»</span>
                <h3>Community<br />&amp; messaging</h3>
                <p>Share posts, join discussions,<br />and connect through direct<br />messages and attachments.</p>
              </div>
              <div className="landing-message-preview">
                <h4>Learning conversation</h4>
                <span className="landing-message-tab">Messages</span>
                <p className="landing-message-bubble">I can share design tips.<br />Could we exchange skills?</p>
                <p className="landing-message-bubble landing-message-bubble-reply">Let’s discuss what we each<br />want to learn.</p>
                <span className="landing-attachment">Attachment · Learning notes</span>
                <small>Example conversation</small>
              </div>
            </article>

            <article className="landing-feature-card landing-requests-feature">
              <div className="landing-request-preview">
                <h4>Learning requests</h4>
                <p>Manage your exchanges<br />and learning connections.</p>
                <Link to="/requests">View requests</Link>
              </div>
              <h3>Requests<br />&amp; reviews</h3>
              <div className="landing-review-preview">
                <h4>Build trust through feedback</h4>
                <p>Review your interactions<br />and skill exchanges.</p>
              </div>
            </article>
          </div>

          <p className="landing-feature-footnote">Built around people, knowledge, and shared growth.</p>
        </section>

        <section className="landing-discover" id="explore-skills" aria-labelledby="discover-title">
          <div className="landing-section-heading">
            <span className="landing-section-pill">Explore skills</span>
            <h2 id="discover-title">Your skills. Their knowledge.<br />Endless possibilities.</h2>
            <p>Discover people by the skills and interests you want to explore.</p>
          </div>
          <div className="landing-skill-grid">
            {popularSkills.map(({ icon, provider, label, highlighted }) => (
              <article className={`landing-skill-card${highlighted ? " is-highlighted" : ""}`} key={label}>
                <span className="landing-skill-icon-wrap" aria-hidden="true">
                  <img
                    className={`landing-skill-icon${provider === "icons8" ? " is-icons8" : ""}`}
                    src={icon}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span>{label}</span>
              </article>
            ))}
          </div>
          <p className="landing-icons-credit">
            Icons by <a href="https://icons8.com" target="_blank" rel="noreferrer">Icons8</a> and{" "}
            <a href="https://iconscout.com/icons" target="_blank" rel="noreferrer">IconScout</a>
          </p>
          <p className="landing-discover-footnote">Teach a skill you love. Find someone who can teach you theirs.</p>
        </section>

        <section className="landing-audience" aria-labelledby="audience-title">
          <div className="landing-section-heading">
            <span className="landing-section-pill">Who it’s for</span>
            <h2 id="audience-title">Different journeys.<br />One learning community.</h2>
          </div>

          <div className="landing-audience-grid">
            <div className="landing-audience-column">
              <article className="landing-audience-card landing-audience-tall">
                <h3>Students</h3>
                <p>Connect with college and university peers. Find study partners, share knowledge, and work through new ideas together.</p>
                <Link to="/users">Campus connections <ArrowRight size={15} /></Link>
              </article>
              <article className="landing-audience-card">
                <h3>Skill enthusiasts</h3>
                <p>Explore new interests and find people who can help you develop your next skill.</p>
                <Link to="/users">Keep discovering <ArrowRight size={15} /></Link>
              </article>
            </div>
            <div className="landing-audience-column">
              <article className="landing-audience-card">
                <h3>Self-learners</h3>
                <p>Learn from others and bring a community into your independent learning journey.</p>
                <Link to="/users">Learn your way <ArrowRight size={15} /></Link>
              </article>
              <article className="landing-audience-card landing-audience-tall">
                <h3>Knowledge sharers</h3>
                <p>Turn what you know into something someone else can learn. Showcase your expertise and exchange skills with curious people.</p>
                <Link to="/users">Share your expertise <ArrowRight size={15} /></Link>
              </article>
            </div>
            <div className="landing-audience-column">
              <article className="landing-audience-card">
                <h3>Study partners</h3>
                <p>Find people with shared interests to discuss ideas and learn alongside.</p>
                <Link to="/users">Grow together <ArrowRight size={15} /></Link>
              </article>
              <article className="landing-audience-card landing-audience-highlight landing-audience-tall">
                <h3>Better<br />together.</h3>
                <p>Everyone has something to teach.<br />Everyone has something to learn.</p>
                <Link to="/users">Meet your learning community <ArrowRight size={15} /></Link>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-how" id="how-it-works" aria-labelledby="how-title">
          <div className="landing-section-heading">
            <span className="landing-section-pill">How it works</span>
            <h2 id="how-title">Start your next skill exchange</h2>
          </div>

          <div className="landing-steps-grid">
            <article className="landing-step-card">
              <h3>Build your profile</h3>
              <p>Let the community get to know you.</p>
              <strong className="landing-step-number">01</strong>
              <span className="landing-step-caption">Your next step</span>
              <button type="button" className="landing-step-action" onClick={openPrimary}>Create your profile</button>
              <ul>
                <li><Check size={14} />Add your profile photo &amp; banner</li>
                <li><Check size={14} />Share the skills you can teach</li>
                <li><Check size={14} />Show what you want to learn</li>
                <li><Check size={14} />Highlight interests &amp; expertise</li>
                <li><Check size={14} />Make your learning goals visible</li>
              </ul>
            </article>

            <article className="landing-step-card landing-step-card-primary">
              <h3>Find your people</h3>
              <p>Connect through skills and interests.</p>
              <strong className="landing-step-number">02</strong>
              <span className="landing-step-caption">Your next step</span>
              <Link to="/users" className="landing-step-action">Explore learners</Link>
              <ul>
                <li><Check size={14} />Discover people and their skills</li>
                <li><Check size={14} />View profiles and shared interests</li>
                <li><Check size={14} />Send a skill exchange request</li>
                <li><Check size={14} />Discuss opportunities in messages</li>
                <li><Check size={14} />Share ideas and attachments</li>
              </ul>
            </article>

            <article className="landing-step-card">
              <h3>Learn &amp; share</h3>
              <p>Grow through knowledge exchange.</p>
              <strong className="landing-step-number">03</strong>
              <span className="landing-step-caption">Your next step</span>
              <Link to="/community" className="landing-step-action">Join the community</Link>
              <ul>
                <li><Check size={14} />Manage requests and exchanges</li>
                <li><Check size={14} />Share posts and learning ideas</li>
                <li><Check size={14} />Take part in community discussions</li>
                <li><Check size={14} />Explore AI and Study Planner</li>
                <li><Check size={14} />Review your learning experiences</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="landing-faqs" id="faqs" aria-label="Frequently asked questions">
          <FaqsSection />
        </section>
      </main>

      <LoginModal open={isLoginOpen} onClose={closeLogin} onRegister={openRegisterFromLogin} />
      <RegisterModal open={isRegisterOpen} onClose={closeRegister} onLogin={openLoginFromRegister} />
      <Footer onOpenLogin={() => setIsLoginOpen(true)} />
    </div>
  );
}

export default LandingPage;
