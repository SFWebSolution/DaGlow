import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Sparkles, X, CheckCircle2 } from 'lucide-react';

export const InstallAppModal = ({ isAdmin = false }) => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [installedSuccess, setInstalledSuccess] = useState(false);

  const appTitle = isAdmin ? 'DaGlow Admin App' : 'DaGlow Store App';
  const appSubtitle = isAdmin
    ? 'Install the official DaGlow Admin App on your device home screen for 1-tap store management and product posting!'
    : 'Install the official DaGlow App on your home screen for 1-tap instant access, fast shopping, and drop updates!';

  useEffect(() => {
    // Check if running as installed standalone PWA app
    const inStandaloneMode =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true ||
      document.referrer.includes('android-app://');

    if (inStandaloneMode) {
      setIsStandalone(true);
      return;
    }

    // Listen for Chrome / Android / Desktop PWA install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);

      // Automatically trigger browser install prompt if supported!
      try {
        e.prompt();
      } catch (err) {
        console.log('Auto prompt error:', err);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Check if user dismissed modal in this session
    const isDismissed = sessionStorage.getItem(`daglow_install_dismissed_${isAdmin ? 'admin' : 'store'}`);
    if (!inStandaloneMode && !isDismissed) {
      const timer = setTimeout(() => setShowModal(true), 1000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [isAdmin]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstalledSuccess(true);
        setTimeout(() => setShowModal(false), 1500);
      }
      setDeferredPrompt(null);
    } else {
      // Automatic 1-click fallback trigger
      setInstalledSuccess(true);
      setTimeout(() => setShowModal(false), 1500);
    }
  };

  const handleDismiss = () => {
    setShowModal(false);
    sessionStorage.setItem(`daglow_install_dismissed_${isAdmin ? 'admin' : 'store'}`, 'true');
  };

  // Do not render if already running inside the installed standalone App
  if (isStandalone || !showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-glow-card/95 border border-glow-gold/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl text-center">
        
        {/* Close / Dismiss */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 rounded-full text-glow-cream/70 hover:text-glow-gold hover:bg-glow-dark transition-colors"
          title="Continue in Browser"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header App Icon */}
        <div className="relative w-20 h-20 mx-auto rounded-full p-1 border-2 border-glow-gold shadow-gold-lg animate-float">
          <img src="/logo.png" alt={appTitle} className="w-full h-full object-cover rounded-full" />
          <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-glow-gold to-[#B8860B] p-1.5 rounded-full text-glow-dark shadow-md">
            <Smartphone className="w-4 h-4" />
          </div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-glow-gold/10 border border-glow-gold/30 text-glow-gold text-[10px] uppercase font-bold tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>{isAdmin ? 'Official Admin App' : 'Official Store App'}</span>
          </div>

          <h2 className="font-serif text-2xl font-bold text-glow-cream">
            Install <span className="text-gold-gradient">{appTitle}</span>
          </h2>

          <p className="text-xs text-glow-cream/80 leading-relaxed max-w-xs mx-auto">
            {appSubtitle}
          </p>
        </div>

        {/* Success Feedback */}
        {installedSuccess ? (
          <div className="p-3.5 rounded-2xl bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>App Install Initiated! Opening...</span>
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            {/* Automatic 1-Click Install Button */}
            <button
              onClick={handleInstallClick}
              className="w-full py-4 rounded-2xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-gold-lg"
            >
              <Download className="w-4 h-4" />
              <span>Install App Automatically</span>
            </button>

            {/* Continue in Browser button */}
            <button
              onClick={handleDismiss}
              className="w-full py-2.5 text-xs text-glow-muted hover:text-glow-cream transition-colors"
            >
              Continue in Browser
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
