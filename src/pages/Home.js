import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ medicines, reminders }) {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
      <div className="flex-grow flex flex-col justify-center px-4 pt-16">
        {/* Header Image */}
        <div className="flex justify-center items-center pb-8">
          <img 
            className="w-28 h-28 object-contain" 
            alt="A stylized heart with a plus sign inside, representing health and care."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRiz18lFqCmN_x6oEnA_1ECHu7ub1-487yIxPncRhOOWK1fJ7fLsymR5eSg7pxSRMIi7XQpOaInTupQbGTRu7c-CEvJUmGE19rRE7_a-DP6LlLm7Frq944vwd2u7knaBNd9yMW2obUG0P-7oYybFerqG7kJ_543kbwQjbQ3Ao44VBHIn2L5uZWAjYzfv43cJqwC5UC983-rXY6wTaoZ6S6mSJYhCMXtplaUph-2jTzG6ExwePpgr245LcI6QUbGdSLUberay8frWk"
          />
        </div>

        {/* Headline */}
        <h1 className="text-text-light dark:text-text-dark tracking-tight text-4xl font-bold leading-tight text-center pb-3">
          Welcome to MediBuddy
        </h1>

        {/* Body Text */}
        <p className="text-text-light/80 dark:text-text-dark/80 text-lg font-normal leading-normal pb-8 text-center">
          Your partner for simple and safe medication management.
        </p>

        {/* Feature Highlights */}
        <div className="flex flex-col gap-4 pb-8">
          <div 
            className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black/20 p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/reminders')}
          >
            <div className="text-accent flex-shrink-0">
              <span className="material-symbols-outlined !text-4xl">notifications_active</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-text-light dark:text-text-dark text-base font-bold leading-tight">
                Medication Reminders
              </h2>
              <p className="text-text-light/70 dark:text-text-dark/70 text-sm font-normal leading-normal">
                Never miss a dose again.
              </p>
            </div>
          </div>

          <div 
            className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black/20 p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/scan')}
          >
            <div className="text-accent flex-shrink-0">
              <span className="material-symbols-outlined !text-4xl">document_scanner</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-text-light dark:text-text-dark text-base font-bold leading-tight">
                Easy Prescription Scans
              </h2>
              <p className="text-text-light/70 dark:text-text-dark/70 text-sm font-normal leading-normal">
                Just use your camera.
              </p>
            </div>
          </div>

          <div 
            className="flex items-center gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black/20 p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate('/caregiver')}
          >
            <div className="text-accent flex-shrink-0">
              <span className="material-symbols-outlined !text-4xl">supervisor_account</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-text-light dark:text-text-dark text-base font-bold leading-tight">
                Caregiver Support
              </h2>
              <p className="text-text-light/70 dark:text-text-dark/70 text-sm font-normal leading-normal">
                Stay connected with family.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="px-4 pb-8 pt-4 bg-background-light dark:bg-background-dark sticky bottom-0">
        {/* Primary CTA */}
        <div className="flex">
          <button 
            onClick={() => navigate('/home')}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 flex-1 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
          >
            <span className="truncate">Get Started</span>
          </button>
        </div>

        {/* Secondary CTA */}
        <div className="flex pt-4">
          <button 
            onClick={() => {
              // Voice setup functionality
              if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance('Welcome to MediBuddy. Let me help you set up your medications.');
                speechSynthesis.speak(utterance);
              }
              navigate('/home');
            }}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 flex-1 bg-primary/20 dark:bg-primary/30 text-primary dark:text-white text-lg font-bold leading-normal tracking-[0.015em] gap-2 hover:bg-primary/30 transition-colors"
          >
            <span className="material-symbols-outlined">mic</span>
            <span className="truncate">Use Voice Setup</span>
          </button>
        </div>

        {/* Privacy Assurance */}
        <div className="text-center pt-6">
          <p className="text-xs text-text-light/60 dark:text-text-dark/60">
            By continuing, you agree to our{' '}
            <a className="underline" href="#terms">Terms of Service</a> and{' '}
            <a className="underline" href="#privacy">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;