import "../styles/auth.css";
import { SignInButton } from "@clerk/clerk-react";

const AuthPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-hero">
          <div className="brand-container">
            <img src="/logo.png" alt="Slap" className="brand-logo" />
            <span className="brand-name">Slap</span>
          </div>

          <h1 className="hero-title">Là où le travail se passe ✨</h1>

          <p className="hero-subtitle">
            Connectez-vous instantanément avec votre équipe via des messages sécurisés en temps réel.
            Profitez d'une collaboration transparente avec des fonctionnalités puissantes conçues pour les équipes modernes.
          </p>

          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">💬</span>
              <span>Messagerie en temps réel</span>
            </div>

            <div className="feature-item">
              <span className="feature-icon">🎥</span>
              <span>Appels vidéo et réunions</span>
            </div>

            <div className="feature-item">
              <span className="feature-icon">🔒</span>
              <span>Sécurisé et privé</span>
            </div>
          </div>

          <SignInButton mode="modal">
            <button className="cta-button">
              Commencer avec Slap
              <span className="button-arrow">→</span>
            </button>
          </SignInButton>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-image-container">
          <img src="/auth-i.png" alt="Collaboration d'équipe" className="auth-image" />
          <div className="image-overlay"></div>
        </div>
      </div>
    </div>
  );
};
export default AuthPage;