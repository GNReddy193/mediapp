import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomeNav({ medicines, reminders }) {
  const navigate = useNavigate();

  // Get current time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleEmergency = () => {
    if (window.confirm('Do you need emergency assistance? This will call emergency services.')) {
      // In a real app, this would trigger emergency protocols
      window.location.href = 'tel:911';
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center p-4 pb-2 bg-background-light dark:bg-background-dark">
        <div className="flex size-12 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{
              backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJN-ZG2HNZXhIGrMpLcuol20TXGkpjw_rc_n-3LHlW8L3A1O7Gx6cLbVvRh8gDAQhTpUDO7jtFdAteOnEEUX1QV9Z84Fjofn5JmA2BoPY9uNyvvvjwKJobR8U97AiN8WylAjWWgkPptgkIINtyQsX6jRuPovLeSpsA6fYr9Cwn9d5j4IrqRJst38jASGhf0xNDPvf6983yLeVZa_gLwI9Nms5r17HOIIS3B1P0UEt3xGHVIkUJnT1OT-tYceCygZAfSMKfli4baMk")'
            }}
          ></div>
        </div>
        <h1 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] flex-1">
          {getGreeting()}, User!
        </h1>
        <div className="flex w-12 items-center justify-end">
          <button 
            onClick={() => navigate('/settings')}
            className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-transparent text-text-light dark:text-text-dark gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0"
          >
            <span className="material-symbols-outlined text-3xl">settings</span>
          </button>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-4 bg-background-light dark:bg-background-dark"></div>

      {/* Main Navigation Grid */}
      <div className="grid grid-cols-2 gap-4 p-4">
        {/* Scan Prescription */}
        <div 
          onClick={() => navigate('/scan')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            document_scanner
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              Scan Prescription
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              Add a new medication
            </p>
          </div>
        </div>

        {/* My Medicines */}
        <div 
          onClick={() => navigate('/medicines')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            pill
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              My Medicines
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              View your medications
            </p>
          </div>
        </div>

        {/* Reminders */}
        <div 
          onClick={() => navigate('/reminders')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            notifications_active
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              Reminders
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              Manage your schedule
            </p>
          </div>
        </div>

        {/* Caregiver */}
        <div 
          onClick={() => navigate('/caregiver')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            group
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              Caregiver
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              Connect with helpers
            </p>
          </div>
        </div>

        {/* History */}
        <div 
          onClick={() => navigate('/history')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            history
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              History
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              View past activity
            </p>
          </div>
        </div>

        {/* Invitations */}
        <div 
          onClick={() => navigate('/pending-invites')}
          className="flex flex-1 flex-col gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 items-center justify-center aspect-square cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="material-symbols-outlined text-4xl text-text-light dark:text-text-dark">
            mark_email_unread
          </span>
          <div className="flex flex-col gap-1 text-center">
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
              Invitations
            </h2>
            <p className="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">
              Check for requests
            </p>
          </div>
        </div>
      </div>

      {/* Spacer to push FAB down */}
      <div className="flex-grow bg-background-light dark:bg-background-dark"></div>

      {/* Floating Action Button - Emergency SOS */}
      <div className="fixed bottom-6 right-6">
        <button 
          onClick={handleEmergency}
          className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 w-16 bg-soft-red text-white text-lg font-bold leading-normal tracking-[0.015em] shadow-lg hover:shadow-xl transition-shadow active:scale-95"
        >
          <span className="material-symbols-outlined text-3xl">sos</span>
        </button>
      </div>
    </div>
  );
}

export default HomeNav;
