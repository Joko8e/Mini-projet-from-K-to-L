import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // Fonction pour faire fuir le bouton "Non"
  const moveNoButton = () => {
    // On génère des coordonnées aléatoires pas trop loin du centre
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    setNoBtnPosition({ x: randomX, y: randomY });
  };

  // Action quand elle clique sur "Oui"
  const handleYes = () => {
    setAccepted(true);
    // Explosion de confettis !
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
    
    // OPTIONNEL : Tu peux ajouter ici un fetch vers un webhook Discord/Telegram
    // pour recevoir un SMS/Notification direct sur ton téléphone quand elle clique !
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans selection:bg-blue-200">
      
      {/* Container Principal style "Formulaire Officiel" */}
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl shadow-xl p-8 text-slate-800 relative overflow-hidden">
        
        {/* Bandeau supérieur style passeport/ambassade */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-white to-red-500" />
        
        {!accepted ? (
          <>
            {/* En-tête */}
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Ministère des Affaires Sentimentales & Internationales
              </span>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                DEMANDE DE VISA RELATIONNEL
              </h1>
              <div className="h-px bg-slate-200 my-4 w-1/2 mx-auto" />
              <p className="text-xs text-slate-500 italic">
                Réf: FR-KR-9000KM // Fuseau : UTC+1 ⇄ UTC+9
              </p>
            </div>

            {/* Corps du Formulaire */}
            <div className="space-y-4 text-sm text-slate-600 mb-8">
              <p>
                Considérant la distance géographique de <strong>9 000 km</strong> et le décalage horaire en vigueur, il est requis de mettre à jour votre statut officiel.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-2">
                <p><strong>Demandeur :</strong> Le mec en France qui attend tes messages</p>
                <p><strong>Bénéficiaire :</strong> La meuf incroyable expatriée en Corée</p>
                <p><strong>Type de contrat :</strong> Copains Officiels (Premium upgrade)</p>
              </div>
              <p className="font-semibold text-slate-800 text-center pt-2">
                Acceptez-vous de basculer dans la version officielle ?
              </p>
            </div>

            {/* Boutons d'action */}
            <div className="flex items-center justify-center gap-4 min-h-[60px] relative">
              {/* Bouton OUI */}
              <button
                onClick={handleYes}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md transition-all transform hover:scale-105 active:scale-95"
              >
                OUI, j'accepte ! 🇰🇷✨
              </button>

              {/* Bouton NON réactif */}
              <motion.button
                animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton} // Pour le mobile (tactile)
                className="px-6 py-3 bg-rose-100 hover:bg-rose-200 text-rose-700 font-medium rounded-lg text-sm border border-rose-200 shadow-sm whitespace-nowrap"
              >
                Non, c'est buggé
              </motion.button>
            </div>
          </>
        ) : (
          /* Écran de succès quand elle a cliqué sur OUI */
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <span className="text-5xl block mb-4">🎉</span>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              VISA ACCORDÉ !
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Félicitations, votre changement de statut a été validé par les autorités compétentes. L'abonnement "Copine Officielle" est activé.
            </p>
            <div className="bg-emerald-50 text-emerald-800 p-4 rounded-lg text-xs font-mono space-y-1 inline-block text-left border border-emerald-100">
              <p>✓ Avantages inclus :</p>
              <p>• Priorité sur les messages du matin</p>
              <p>• Droit exclusif de réclamer des mèmes à 4h du mat</p>
              <p>• Validité : Jusqu'aux prochaines retrouvailles (et plus)</p>
            </div>
            
            {/* Un petit clin d'oeil avec un gif si tu veux */}
            <p className="text-xs text-slate-400 mt-6 italic">
              Un message de confirmation a été envoyé au serveur de ton copain.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}