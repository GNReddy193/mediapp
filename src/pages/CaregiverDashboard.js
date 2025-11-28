import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CaregiverDashboard({ medicines, reminders, adherenceHistory }) {
  const navigate = useNavigate();
  const [urgentAlerts, setUrgentAlerts] = useState(true);

  // Calculate adherence statistics
  const last7Days = adherenceHistory.filter(record => {
    const recordDate = new Date(record.takenTime);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return recordDate >= weekAgo;
  });

  const takenCount = last7Days.filter(r => r.status === 'taken').length;
  const missedCount = last7Days.filter(r => r.status === 'missed').length;
  const totalDoses = last7Days.length;
  const adherenceRate = totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 94;

  const handleCallPatient = () => {
    window.location.href = 'tel:+1234567890';
  };

  const handleInviteCaregiver = () => {
    navigate('/add-caregiver');
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex size-12 shrink-0 items-center justify-start">
          <button 
            onClick={() => navigate(-1)}
            className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 bg-transparent text-text-light dark:text-text-dark gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
          </button>
        </div>
        <h1 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Caregiver Dashboard
        </h1>
        <div className="flex w-12 items-center justify-end"></div>
      </div>

      {/* Caregiver Profile Card */}
      <div className="px-4 pt-4 pb-4">
        <div className="rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-16 shrink-0"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBx9roZXHoExlrodbtkW7yv-4qATN-Hm8STrlGuwBN8mgHPl3fcRjQvRA91eiULXGyMWKhRknjHtP3r5kk8uC_Bx6FPHhX_OxOyX99sCM4vPA9yXtbREHBrnTd2wBqYFtxtU2wel1kG269KaqEc3DiBgeBtPzMsxdfWRL7xbbqEDoYNBeH4XRkCRSgZc7Hk9W9JaGTwD4lIn8MRzcmQe2UI_-nkDdZT0z97OIQ7urIE0TUm0WOFNbrZ2mbLzIF03lGTQoPOR67Sx34")'
                }}
              ></div>
              <div className="flex flex-col">
                <p className="text-2xl font-bold text-text-light dark:text-text-dark">Sarah Miller</p>
                <p className="text-lg text-subtle-light dark:text-subtle-dark">sarah.m@email.com</p>
              </div>
            </div>
            <button className="flex items-center justify-center p-2 text-subtle-light dark:text-subtle-dark">
              <span className="material-symbols-outlined text-3xl">edit</span>
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-text-light/10 dark:border-text-dark/10 pt-4">
            <p className="text-lg font-medium text-text-light dark:text-text-dark">Receive urgent alerts</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={urgentAlerts}
                onChange={(e) => setUrgentAlerts(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-[51px] h-[31px] bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[27px] after:w-[27px] after:transition-all peer-checked:bg-approval"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Needs Your Attention */}
      <h2 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
        Needs Your Attention
      </h2>
      <div className="px-4 pb-2">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark border-2 border-alert">
          <div className="flex w-full grow flex-col items-stretch justify-center gap-4 p-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-alert text-3xl">warning</span>
              <p className="text-alert text-base font-bold">Missed Medication</p>
            </div>
            <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">
              Robert missed his 8:00 AM dose of Lisinopril.
            </p>
            <p className="text-subtle-light dark:text-subtle-dark text-lg font-normal leading-normal">
              This happened 25 minutes ago.
            </p>
            <button 
              onClick={handleCallPatient}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-alert text-white text-lg font-bold leading-normal gap-2"
            >
              <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                call
              </span>
              <span className="truncate">Call Robert Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* Review & Approve */}
      <h2 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">
        Review &amp; Approve
      </h2>
      
      {/* Dosage Change */}
      <div className="px-4 pb-4">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark">
          <div className="flex w-full grow flex-col items-stretch justify-center gap-4 p-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-approval text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                task_alt
              </span>
              <p className="text-approval text-base font-bold">New Dosage</p>
            </div>
            <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">
              Change for Metformin
            </p>
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 text-center bg-slate-100 dark:bg-white/10 p-3 rounded-lg">
                <p className="text-subtle-light dark:text-subtle-dark text-sm font-medium">FROM</p>
                <p className="text-text-light dark:text-text-dark text-lg font-medium">500mg, twice daily</p>
              </div>
              <span className="material-symbols-outlined text-3xl text-subtle-light dark:text-subtle-dark">
                arrow_forward
              </span>
              <div className="flex-1 text-center bg-primary/20 p-3 rounded-lg">
                <p className="text-primary text-sm font-bold">TO</p>
                <p className="text-text-light dark:text-text-dark text-lg font-bold">750mg, twice daily</p>
              </div>
            </div>
            <div className="grid grid-cols-2 items-center gap-3 pt-2">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-deny/20 dark:bg-deny/30 text-text-light dark:text-text-dark text-lg font-bold leading-normal gap-2">
                <span className="material-symbols-outlined text-2xl">close</span>
                <span className="truncate">Deny</span>
              </button>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-approval text-white text-lg font-bold leading-normal gap-2">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check
                </span>
                <span className="truncate">Approve</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* New Prescription */}
      <div className="px-4 pb-2">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark">
          <div className="flex w-full grow flex-col items-stretch justify-center gap-4 p-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-approval text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                task_alt
              </span>
              <p className="text-approval text-base font-bold">New Prescription</p>
            </div>
            <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">
              Add Atorvastatin (10mg)
            </p>
            <p className="text-subtle-light dark:text-subtle-dark text-lg font-normal leading-normal">
              Dr. Miller prescribed this for cholesterol. Take one pill every evening.
            </p>
            <div className="grid grid-cols-2 items-center gap-3 pt-2">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-deny/20 dark:bg-deny/30 text-text-light dark:text-text-dark text-lg font-bold leading-normal gap-2">
                <span className="material-symbols-outlined text-2xl">close</span>
                <span className="truncate">Deny</span>
              </button>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-approval text-white text-lg font-bold leading-normal gap-2">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check
                </span>
                <span className="truncate">Approve</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Medication Progress */}
      <h2 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">
        Medication Progress
      </h2>
      <div className="px-4 pb-2">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative size-24">
              <svg className="size-full" height="36" viewBox="0 0 36 36" width="36" xmlns="http://www.w3.org/2000/svg">
                <circle className="stroke-primary/20" cx="18" cy="18" fill="none" r="16" strokeWidth="4"></circle>
                <circle 
                  className="stroke-primary" 
                  cx="18" 
                  cy="18" 
                  fill="none" 
                  r="16" 
                  strokeDasharray={`${adherenceRate} 100`}
                  strokeLinecap="round" 
                  strokeWidth="4" 
                  transform="rotate(-90 18 18)"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-text-light dark:text-text-dark">{adherenceRate}%</span>
                <span className="text-sm font-medium text-subtle-light dark:text-subtle-dark">Taken</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex justify-between items-baseline">
                <p className="text-lg font-medium text-text-light dark:text-text-dark">Doses Taken</p>
                <p className="text-xl font-bold text-text-light dark:text-text-dark">32 / 34</p>
              </div>
              <div className="flex justify-between items-baseline">
                <p className="text-lg font-medium text-subtle-light dark:text-subtle-dark">Doses Missed</p>
                <p className="text-xl font-bold text-alert">2</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => navigate('/full-report')}
            className="mt-4 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-primary/20 text-primary text-lg font-bold leading-normal gap-2 hover:bg-primary/30 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">timeline</span>
            <span className="truncate">See Full Report</span>
          </button>
        </div>
      </div>

      {/* Add to the Care Team */}
      <h2 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">
        Add to the Care Team
      </h2>
      <div className="px-4 pb-8">
        <div className="flex flex-col items-center justify-between rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] bg-card-light dark:bg-card-dark p-6 text-center gap-4">
          <div className="flex size-16 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-4xl">group_add</span>
          </div>
          <div className="flex flex-col">
            <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight">
              Invite a New Caregiver
            </p>
            <p className="text-subtle-light dark:text-subtle-dark text-lg font-normal mt-1">
              Easily add a family member or friend to help. They'll get alerts and can help manage medications.
            </p>
          </div>
          <button 
            onClick={handleInviteCaregiver}
            className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-primary text-text-light text-lg font-bold leading-normal gap-2"
          >
            <span className="material-symbols-outlined text-2xl">send</span>
            <span className="truncate">Send Invite</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CaregiverDashboard;
