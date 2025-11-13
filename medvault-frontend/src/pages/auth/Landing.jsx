import { useNavigate } from 'react-router-dom';
import '../../styles/Landing.css';

function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "🏥",
      title: "Secure Medical Records",
      description: "Store and access your medical records securely with advanced encryption and privacy controls."
    },
    {
      icon: "👨‍⚕️",
      title: "Doctor Appointments",
      description: "Book appointments with qualified doctors and manage your healthcare schedule effortlessly."
    },
    {
      icon: "🚑",
      title: "Emergency Services",
      description: "Quick access to emergency medical services when you need them most."
    },
    {
      icon: "📊",
      title: "Health Analytics",
      description: "Track your health metrics and get insights to maintain a healthy lifestyle."
    },
    {
      icon: "🔒",
      title: "Privacy First",
      description: "Your health data is protected with industry-leading security standards."
    },
    {
      icon: "📱",
      title: "Mobile Access",
      description: "Access your medical information anytime, anywhere with our mobile-friendly platform."
    }
  ];

  return (
    <div className="landing-container">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              <div className="logo-icon">
                <span className="logo-text">MV</span>
              </div>
              <span className="logo-text">MedVault</span>
            </div>

            <div className="nav-buttons">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/login'); }}
                className="nav-btn"
              >
                Login
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/register'); }}
                className="nav-primary-btn"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1 className="hero-title">
            Your Health,
            <span> Securely Stored</span>
          </h1>

          <p className="hero-description">
            Experience the future of healthcare management with MedVault.
            Secure, accessible, and comprehensive medical record management at your fingertips.
          </p>

          <div className="hero-buttons">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); navigate('/register'); }}
              className="hero-btn"
            >
              Start Your Journey
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); navigate('/login'); }}
              className="hero-secondary-btn"
            >
              Sign In
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">
              Why Choose MedVault?
            </h2>
            <p className="features-description">
              Comprehensive healthcare management with cutting-edge technology and unparalleled security.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-container">
          <h2 className="cta-title">
            Ready to Take Control of Your Health?
          </h2>
          <p className="cta-description">
            Join thousands of users who trust MedVault with their healthcare data.
            Start your secure healthcare journey today.
          </p>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); navigate('/register'); }}
            className="cta-btn"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <span className="footer-logo-text">MV</span>
            </div>
            <span className="footer-logo-text">MedVault</span>
          </div>
          <p className="footer-text">
            © 2024 MedVault. Your health, our priority.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
