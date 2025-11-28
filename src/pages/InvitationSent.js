import React from 'react';
import { useNavigate } from 'react-router-dom';

function InvitationSent() {
  const navigate = useNavigate();

  const handleDone = () => {
    navigate('/caregiver');
  };

  return (
    <div className="relative flex h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Confirmation
        </h2>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        {/* Success Icon */}
        <div className="flex items-center justify-center bg-primary rounded-full h-24 w-24 mb-6">
          <span 
            className="material-symbols-outlined text-text-light text-6xl"
            style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}
          >
            check
          </span>
        </div>

        {/* Headline Text */}
        <h1 className="text-text-light dark:text-text-dark tracking-tight text-[32px] font-bold leading-tight px-4 pb-3">
          Invitation Sent!
        </h1>

        {/* Body Text */}
        <p className="text-text-light/80 dark:text-text-dark/80 text-base font-normal leading-normal pb-3 pt-1 px-4 max-w-sm">
          We've sent an invitation to your caregiver. They will receive an email with instructions on how to join your MediBuddy circle.
        </p>
      </div>

      {/* Action Button */}
      <div className="px-4 py-8">
        <button 
          onClick={handleDone}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 flex-1 w-full bg-primary text-text-light text-lg font-bold leading-normal tracking-[0.015em] transition-transform active:scale-95"
        >
          <span className="truncate">Done</span>
        </button>
      </div>
    </div>
  );
}

export default InvitationSent;
