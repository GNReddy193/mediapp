import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { speakReminder } from '../utils/reminderService';

function ReminderSetup({ medicines, reminders, setReminders, adherenceHistory, setAdherenceHistory }) {
  const navigate = useNavigate();
  const [selectedMedicine, setSelectedMedicine] = useState(medicines[0] || null);
  const [showMedicineSelector, setShowMedicineSelector] = useState(false);
  const [timeSlot, setTimeSlot] = useState('Morning');
  const [hour] = useState(9);
  const [minute] = useState(30);
  const [amPm, setAmPm] = useState('AM');
  const [doseCount, setDoseCount] = useState(1);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  // Check for due reminders
  useEffect(() => {
    const checkReminders = setInterval(() => {
      const now = new Date();
      reminders.forEach(reminder => {
        const reminderDate = new Date(reminder.nextDose);
        if (reminderDate <= now && !reminder.taken) {
          triggerReminder(reminder);
        }
      });
    }, 30000);

    return () => clearInterval(checkReminders);
  }, [reminders]);

  const triggerReminder = (reminder) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Medicine Reminder', {
        body: `Time to take ${reminder.medicineName} - ${reminder.dosage}`,
        icon: '💊',
        requireInteraction: true
      });
    }

    if (reminder.voiceEnabled) {
      speakReminder(reminder.medicineName);
    }
  };

  const handleSaveReminder = () => {
    if (!selectedMedicine) {
      alert('Please select a medicine first');
      return;
    }

    // Convert to 24-hour format
    let hour24 = hour;
    if (amPm === 'PM' && hour !== 12) hour24 += 12;
    if (amPm === 'AM' && hour === 12) hour24 = 0;

    const nextDose = new Date();
    nextDose.setHours(hour24, minute, 0);

    if (nextDose < new Date()) {
      nextDose.setDate(nextDose.getDate() + 1);
    }

    const newReminder = {
      id: Date.now(),
      medicineId: selectedMedicine.id,
      medicineName: selectedMedicine.name,
      dosage: selectedMedicine.dosage,
      time: `${hour}:${minute.toString().padStart(2, '0')} ${amPm}`,
      timeSlot,
      doseCount,
      nextDose: nextDose.toISOString(),
      repeatDaily: true,
      voiceEnabled,
      taken: false,
      createdAt: new Date().toISOString()
    };

    setReminders([...reminders, newReminder]);

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    alert('Reminder saved successfully!');
    navigate('/');
  };

  const incrementDose = () => setDoseCount(prev => Math.min(prev + 1, 10));
  const decrementDose = () => setDoseCount(prev => Math.max(prev - 1, 1));

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <div 
          onClick={() => navigate(-1)}
          className="text-text-light dark:text-text-dark flex size-12 shrink-0 items-center justify-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </div>
        <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Set Reminder
        </h2>
        <div className="flex size-12 shrink-0 items-center"></div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col px-4 pt-4 pb-6 space-y-8 flex-grow">
        {/* Medicine Selector */}
        <div>
          <h1 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] text-left pb-3">
            What medicine is this for?
          </h1>
          <button 
            onClick={() => setShowMedicineSelector(!showMedicineSelector)}
            className="flex w-full items-center justify-between rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm text-left transition-transform active:scale-[0.98]"
          >
            <div className="flex items-center space-x-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-subtle-light dark:bg-surface-subtle-dark">
                <span className="material-symbols-outlined text-4xl text-primary-accent">medication</span>
              </div>
              <div>
                <p className="text-lg font-semibold text-text-light dark:text-text-dark">
                  {selectedMedicine?.name || 'Select Medicine'}
                </p>
                <p className="text-base text-text-subtle-light dark:text-text-subtle-dark">
                  Tap to change
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-3xl text-text-subtle-light dark:text-text-subtle-dark">
              chevron_right
            </span>
          </button>

          {/* Medicine Selector Dropdown */}
          {showMedicineSelector && medicines.length > 0 && (
            <div className="mt-2 rounded-xl bg-surface-light dark:bg-surface-dark shadow-lg p-2">
              {medicines.map(med => (
                <button
                  key={med.id}
                  onClick={() => {
                    setSelectedMedicine(med);
                    setShowMedicineSelector(false);
                  }}
                  className="w-full text-left p-3 rounded-lg hover:bg-surface-subtle-light dark:hover:bg-surface-subtle-dark transition-colors"
                >
                  <p className="text-lg font-semibold text-text-light dark:text-text-dark">
                    {med.name}
                  </p>
                  <p className="text-sm text-text-subtle-light dark:text-text-subtle-dark">
                    {med.dosage}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Section 1: Time Selection */}
        <div>
          <h1 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] text-left pb-3">
            When to take it?
          </h1>
          <div className="flex flex-col bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm">
            {/* Time Slot Selector */}
            <div className="flex p-2">
              <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-surface-subtle-light dark:bg-surface-subtle-dark p-1">
                {['Morning', 'Noon', 'Evening', 'Bedtime'].map((slot) => (
                  <label
                    key={slot}
                    className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-base font-medium leading-normal transition-colors ${
                      timeSlot === slot
                        ? 'bg-primary-accent shadow-md text-white'
                        : 'text-text-subtle-light dark:text-text-subtle-dark'
                    }`}
                  >
                    <span className="truncate">{slot}</span>
                    <input
                      type="radio"
                      name="time-slot"
                      value={slot}
                      checked={timeSlot === slot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="invisible w-0"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Time Picker */}
            <div className="flex justify-center px-4 py-3">
              {/* Hour */}
              <div className="group flex-1">
                <p className="text-text-subtle-light dark:text-text-subtle-dark text-xl font-medium leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center">
                  {hour === 1 ? 12 : hour - 1}
                </p>
                <p className="text-text-light dark:text-text-dark text-4xl font-bold leading-normal tracking-[0.015em] flex h-14 items-center justify-center truncate px-4 text-center">
                  {hour}
                </p>
                <p className="text-text-subtle-light dark:text-text-subtle-dark text-xl font-medium leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center">
                  {hour === 12 ? 1 : hour + 1}
                </p>
              </div>

              <div className="flex items-center justify-center text-4xl font-bold text-text-light dark:text-text-dark pb-1">
                :
              </div>

              {/* Minute */}
              <div className="group flex-1">
                <p className="text-text-subtle-light dark:text-text-subtle-dark text-xl font-medium leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center">
                  {minute === 0 ? 45 : minute - 15}
                </p>
                <p className="text-text-light dark:text-text-dark text-4xl font-bold leading-normal tracking-[0.015em] flex h-14 items-center justify-center truncate px-4 text-center">
                  {minute.toString().padStart(2, '0')}
                </p>
                <p className="text-text-subtle-light dark:text-text-subtle-dark text-xl font-medium leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center">
                  {minute === 45 ? '00' : (minute + 15).toString().padStart(2, '0')}
                </p>
              </div>

              {/* AM/PM */}
              <div className="group flex-1">
                <p 
                  onClick={() => setAmPm('AM')}
                  className={`cursor-pointer text-xl font-bold leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center ${
                    amPm === 'AM' ? 'text-text-light dark:text-text-dark' : 'text-text-subtle-light dark:text-text-subtle-dark'
                  }`}
                >
                  AM
                </p>
                <p 
                  onClick={() => setAmPm('PM')}
                  className={`cursor-pointer text-xl font-medium leading-normal tracking-[0.015em] flex h-11 items-center justify-center truncate px-4 text-center ${
                    amPm === 'PM' ? 'text-text-light dark:text-text-dark font-bold' : 'text-text-subtle-light dark:text-text-subtle-dark'
                  }`}
                >
                  PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Dose Count */}
        <div>
          <h1 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] text-left pb-3">
            How many?
          </h1>
          <div className="flex items-center justify-between rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm">
            <button
              onClick={decrementDose}
              className="flex size-14 items-center justify-center rounded-full bg-surface-subtle-light dark:bg-surface-subtle-dark text-primary-accent transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-4xl">remove</span>
            </button>
            <div className="text-center">
              <p className="text-4xl font-bold text-text-light dark:text-text-dark">{doseCount}</p>
              <p className="text-lg text-text-subtle-light dark:text-text-subtle-dark">
                {doseCount === 1 ? 'pill' : 'pills'}
              </p>
            </div>
            <button
              onClick={incrementDose}
              className="flex size-14 items-center justify-center rounded-full bg-surface-subtle-light dark:bg-surface-subtle-dark text-primary-accent transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-4xl">add</span>
            </button>
          </div>
        </div>

        {/* Section 3: Voice Reminder */}
        <div>
          <h1 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] text-left pb-3">
            Add a voice alert?
          </h1>
          <div className="flex flex-col rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <label
                htmlFor="voice-toggle"
                className="text-lg font-medium text-text-light dark:text-text-dark"
              >
                Enable voice reminder
              </label>
              <div className="relative inline-flex h-8 w-14 cursor-pointer items-center rounded-full">
                <input
                  id="voice-toggle"
                  type="checkbox"
                  checked={voiceEnabled}
                  onChange={(e) => setVoiceEnabled(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-full w-full rounded-full bg-surface-subtle-light dark:bg-surface-subtle-dark peer-checked:bg-primary"></div>
                <div className="absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow-md transition-transform peer-checked:translate-x-6"></div>
              </div>
            </div>
            <p className="text-text-subtle-light dark:text-text-subtle-dark text-base mt-2">
              MediBuddy will speak the reminder out loud.
            </p>
          </div>
        </div>

        <div className="flex-grow"></div>

        {/* Save Button */}
        <div className="pt-4">
          <button
            onClick={handleSaveReminder}
            className="flex w-full items-center justify-center rounded-xl bg-primary-accent px-6 py-5 text-xl font-bold text-white shadow-lg transition-transform active:scale-95"
          >
            Save Reminder
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReminderSetup;
