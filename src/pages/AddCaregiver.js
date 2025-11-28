import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddCaregiver() {
  const navigate = useNavigate();
  const [caregiverName, setCaregiverName] = useState('');
  const [caregiverPhone, setCaregiverPhone] = useState('');

  const handleSelectFromContacts = () => {
    // In a real app, this would open the device's contact picker
    if ('contacts' in navigator && 'ContactsManager' in window) {
      // Contact Picker API (experimental)
      alert('Contact picker would open here on supported devices');
    } else {
      alert('Contact picker is not supported on this device. Please enter details manually.');
    }
  };

  const handleSendInvitation = () => {
    if (!caregiverName || !caregiverPhone) {
      alert('Please enter both name and phone number');
      return;
    }

    // In a real app, this would send an SMS/email invitation
    const message = `Hi ${caregiverName}! You've been invited to be a caregiver on MediBuddy. Download the app and use this code to connect.`;
    
    // Simulate sending invitation (in production, call API here)
    console.log(`Invitation sent to ${caregiverName} at ${caregiverPhone}`);
    
    // Navigate to confirmation page
    navigate('/invitation-sent');
  };

  const isFormValid = caregiverName.trim() !== '' && caregiverPhone.trim() !== '';

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <div className="flex flex-col h-full flex-1">
        {/* Top App Bar */}
        <div className="flex items-center p-4 pb-2 justify-between bg-background-light dark:bg-background-dark">
          <div 
            onClick={() => navigate(-1)}
            className="flex size-12 shrink-0 items-center justify-start text-text-light dark:text-text-dark cursor-pointer"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
          </div>
          <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Add a Caregiver
          </h2>
        </div>

        {/* Main Content */}
        <div className="flex-grow p-4 space-y-6">
          {/* Select from Contacts Card */}
          <div 
            onClick={handleSelectFromContacts}
            className="bg-primary/10 dark:bg-primary/20 p-6 rounded-xl flex flex-col items-center text-center cursor-pointer hover:bg-primary/15 dark:hover:bg-primary/25 transition-colors"
          >
            <div className="bg-primary text-white rounded-full p-4 mb-4">
              <span 
                className="material-symbols-outlined text-4xl" 
                style={{ fontVariationSettings: "'FILL' 1, 'wght' 400" }}
              >
                contact_phone
              </span>
            </div>
            <h3 className="text-lg font-bold text-primary dark:text-white">
              Select from Contacts
            </h3>
            <p className="text-subtle-light dark:text-slate-300 mt-1 text-base">
              Quickly add a caregiver from your phone's address book.
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <hr className="flex-grow border-subtle-light/20 dark:border-subtle-dark/20" />
            <p className="text-subtle-light dark:text-subtle-dark text-sm font-normal leading-normal">
              OR ENTER MANUALLY
            </p>
            <hr className="flex-grow border-subtle-light/20 dark:border-subtle-dark/20" />
          </div>

          {/* Manual Entry Form */}
          <div className="flex flex-col gap-4">
            {/* Full Name Input */}
            <div className="flex max-w-[480px] flex-wrap items-end">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal pb-2">
                  Caregiver's Full Name
                </p>
                <div className="relative w-full">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-subtle-light dark:text-subtle-dark">
                    person
                  </span>
                  <input
                    type="text"
                    value={caregiverName}
                    onChange={(e) => setCaregiverName(e.target.value)}
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-field-light dark:bg-field-dark h-14 placeholder:text-subtle-light dark:placeholder:text-subtle-dark p-4 pl-12 text-base font-normal leading-normal"
                    placeholder="Enter full name"
                  />
                </div>
              </label>
            </div>

            {/* Phone Number Input */}
            <div className="flex max-w-[480px] flex-wrap items-end">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-text-light dark:text-text-dark text-base font-medium leading-normal pb-2">
                  Caregiver's Phone Number
                </p>
                <div className="relative w-full">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-subtle-light dark:text-subtle-dark">
                    phone
                  </span>
                  <input
                    type="tel"
                    value={caregiverPhone}
                    onChange={(e) => setCaregiverPhone(e.target.value)}
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-field-light dark:bg-field-dark h-14 placeholder:text-subtle-light dark:placeholder:text-subtle-dark p-4 pl-12 text-base font-normal leading-normal"
                    placeholder="Enter phone number"
                  />
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Button */}
        <div className="sticky bottom-0 w-full p-4 bg-background-light dark:bg-background-dark">
          <button
            onClick={handleSendInvitation}
            disabled={!isFormValid}
            className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 gap-2 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] disabled:bg-primary/50 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <span>Send Invitation Message</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCaregiver;
