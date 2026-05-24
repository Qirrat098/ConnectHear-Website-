import './Hero.css';
import logoImg from '../../assets/connecthear_logo_clean.png';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="hero" aria-label="Hero section">
      {/* ── Left: text content ── */}
      <div className="hero__left">
        <div className="hero__text-group">
          <h1 className="hero__title">CTRL + Unify</h1>
          <p className="hero__subtitle">
            Creating a unified, accessible, and seamless communication
            experience for Deaf users using the ConnectHear app
          </p>
        </div>
      </div>

      {/* ── Right: logo ── */}
      <div className="hero__right">
        <div className="hero__logo-block">
          <img
            src={logoImg}
            alt="ConnectHear – hands signing in a teal circle"
            className="hero__logo-img"
          />
          <p className="hero__brand-name">
            <span className="hero__brand-connect">connect</span>
            <span className="hero__brand-hear">hear</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
