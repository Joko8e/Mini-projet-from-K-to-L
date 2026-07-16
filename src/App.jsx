import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './App.css';

const PeonySVG = ({ className }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`peony-bg ${className}`} 
    style={{ color: '#ffe4e6' }}
  >
    <path d="M50 15 C30 15, 20 30, 25 50 C15 60, 20 80, 40 85 C50 95, 70 90, 75 75 C85 70, 85 50, 75 35 C70 20, 60 15, 50 15 Z" fill="currentColor" opacity="0.25" />
    <path d="M50 25 C40 25, 30 35, 35 50 C28 58, 32 72, 45 75 C50 82, 65 80, 68 68 C75 65, 75 52, 68 40 C65 30, 58 25, 50 25 Z" fill="currentColor" opacity="0.4" />
    <path d="M50 35 C45 35, 38 40, 40 50 C35 55, 38 65, 48 65 C52 70, 60 68, 62 60 C68 58, 65 48, 60 42 C58 38, 54 35, 50 35 Z" fill="currentColor" opacity="0.65" />
    <circle cx="50" cy="50" r="5" fill="#fde047" opacity="0.8" />
  </svg>
);

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    const randomX = (Math.random() - 0.5) * 260;
    const randomY = (Math.random() - 0.5) * 260;
    setNoBtnPosition({ x: randomX, y: randomY });
  };

  const handleYes = () => {
    setAccepted(true);
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f43f5e', '#fbcfe8', '#fef08a']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f43f5e', '#fbcfe8', '#fef08a']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <div className="app-container">
      {/* Pivoines en arrière-plan */}
      <PeonySVG className="peony-1" />
      <PeonySVG className="peony-2" />
      <PeonySVG className="peony-3" />

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="visa-card"
          >
            <div className="top-bar" />
            
            <div style={{ textAlign: 'center', paddingTop: '16px' }}>
              <span className="subtitle">Ministère des Affaires Sentimentales & Florales</span>
              <h1 className="serif-title">
                Demande de Visa Relationnel <span style={{ color: '#f43f5e', fontStyle: 'italic', fontWeight: 'normal' }}>Premium</span>
              </h1>
              <div className="divider">
                <span className="line" />
                <span style={{ fontSize: '14px' }}>🌸</span>
                <span className="line" />
              </div>
              <p className="meta-info">RÉF: FR ⇄ KR // 9 000 KM // VALIDITÉ: INFINIE</p>
            </div>

            <div style={{ margin: '24px 0', color: '#475569', fontSize: '14px', lineHeight: '1.6', textAlign: 'center' }}>
              <p style={{ fontWeight: '500' }}>
                Considérant la distance géographique, les 7 heures de décalage et ton amour inconditionnel pour les pivoines, il est urgent de régulariser notre situation.
              </p>
              
              <div className="details-box">
                <div className="detail-row">
                  <span className="detail-label">Demandeur</span>
                  <span className="detail-value">Le mec en France qui attend tes appels</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Bénéficiaire</span>
                  <span className="detail-value">La meuf incroyable expatriée en Corée 🇰🇷</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Type de contrat</span>
                  <span className="detail-value" style={{ color: '#f43f5e' }}>Copains Officiels 💖</span>
                </div>
              </div>

              <p className="question-text">
                Acceptez-vous de basculer officiellement dans notre saison 1 ?
              </p>
            </div>

            <div className="buttons-wrapper">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
                className="btn-oui"
              >
                OUI, j'accepte ! 🌸
              </motion.button>

              <motion.button
                animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="btn-non"
              >
                C'est trop beau pour être vrai
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="visa-card"
            style={{ textAlign: 'center' }}
          >
            <div className="top-bar" />
            <span className="success-icon">🌸✨</span>
            <h2 className="serif-title" style={{ fontSize: '2.2rem', marginBottom: '16px' }}>
              Visa Accordé !
            </h2>
            <p style={{ color: '#475569', fontSize: '14px', marginBottom: '24px', lineHeight: '1.6' }}>
              La demande a été traitée avec succès. L’abonnement <strong style={{ color: '#f43f5e' }}>"Copine Officielle"</strong> a bien été activé sur le réseau France-Corée.
            </p>
            
            <div className="success-box">
              <p style={{ color: '#e11d48', fontWeight: '800', marginBottom: '8px' }}>✓ Droits & Avantages inclus :</p>
              <p style={{ margin: '4px 0' }}>• Un bouquet de pivoines garanti aux prochaines retrouvailles.</p>
              <p style={{ margin: '4px 0' }}>• Accès VIP à mes pensées, peu importe le décalage horaire.</p>
              <p style={{ margin: '4px 0' }}>• Un copain à l'écoute et toujours prêt à rire de tes mèmes.</p>
            </div>
            
            <p className="meta-info" style={{ marginTop: '32px', fontSize: '10px', fontWeight: '600' }}>
              Notification envoyée au serveur de ton copain en France.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}