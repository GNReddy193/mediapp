import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClientScheduleGenerator } from '../services/scheduleService';

function Schedule({ medicines }) {
  const navigate = useNavigate();
  const [schedule, setSchedule] = useState([]);
  const [groupedSchedule, setGroupedSchedule] = useState({});

  useEffect(() => {
    if (medicines.length > 0) {
      generateSchedule();
    }
  }, [medicines]);

  const generateSchedule = () => {
    const generated = ClientScheduleGenerator.generateSchedule(medicines);
    setSchedule(generated);

    // Group by time slot
    const grouped = {
      Morning: [],
      Noon: [],
      Afternoon: [],
      Evening: [],
      Night: [],
      Bedtime: []
    };

    generated.forEach(dose => {
      if (grouped[dose.timeSlot]) {
        grouped[dose.timeSlot].push(dose);
      }
    });

    setGroupedSchedule(grouped);
  };

  const handleCreateReminders = () => {
    // Create reminders from schedule
    const reminders = schedule.map(dose => {
      const nextDose = new Date();
      nextDose.setHours(dose.hour, dose.minute, 0, 0);
      
      if (nextDose < new Date()) {
        nextDose.setDate(nextDose.getDate() + 1);
      }

      return {
        id: Date.now() + Math.random(),
        medicineId: dose.medicineId,
        medicineName: dose.medicineName,
        dosage: dose.dosage,
        time: dose.time,
        timeSlot: dose.timeSlot,
        doseCount: 1,
        voiceEnabled: true,
        repeatDaily: true,
        nextDose: nextDose.toISOString(),
        taken: false,
        createdAt: new Date().toISOString()
      };
    });

    // Save to localStorage (or send to backend)
    localStorage.setItem('reminders', JSON.stringify(reminders));
    
    alert(`${reminders.length} reminders created successfully!`);
    navigate('/reminders');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-border-light dark:border-border-dark">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center text-text-light dark:text-text-dark"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Daily Schedule
        </h1>
        <button 
          onClick={generateSchedule}
          className="flex size-12 shrink-0 items-center justify-center text-text-light dark:text-text-dark"
        >
          <span className="material-symbols-outlined text-3xl">refresh</span>
        </button>
      </div>

      {medicines.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <span className="material-symbols-outlined text-6xl text-subtext-light dark:text-subtext-dark mb-4">
            calendar_today
          </span>
          <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
            No Medicines Added
          </h3>
          <p className="text-base text-subtext-light dark:text-subtext-dark mb-6 max-w-xs">
            Add medicines first to generate your personalized schedule
          </p>
          <button
            onClick={() => navigate('/scan')}
            className="px-6 py-3 bg-primary text-black rounded-xl font-bold"
          >
            Scan Prescription
          </button>
        </div>
      ) : (
        <>
          {/* Summary Card */}
          <div className="p-4">
            <div className="rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-4 shadow-sm">
              <h2 className="text-text-light dark:text-text-dark text-lg font-bold mb-3">
                📅 Your Daily Schedule
              </h2>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-primary">{schedule.length}</p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark mt-1">Total Doses</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">{medicines.length}</p>
                  <p className="text-sm text-subtext-light dark:text-subtext-dark mt-1">Medicines</p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule by Time Slot */}
          <div className="px-4 pb-24">
            {Object.entries(groupedSchedule).map(([slot, doses]) => {
              if (doses.length === 0) return null;

              return (
                <div key={slot} className="mb-6">
                  <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    {slot}
                  </h3>

                  {doses.map((dose, index) => (
                    <div
                      key={index}
                      className="mb-3 rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <span className="material-symbols-outlined text-2xl">pill</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-lg font-bold text-text-light dark:text-text-dark">
                            {dose.medicineName}
                          </p>
                          <p className="text-sm text-subtext-light dark:text-subtext-dark">
                            {dose.dosage} • {dose.time}
                          </p>
                          {dose.instructions && (
                            <p className="text-xs text-subtext-light dark:text-subtext-dark mt-1">
                              {dose.instructions}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{dose.time}</p>
                          <p className="text-xs text-subtext-light dark:text-subtext-dark">
                            Dose {dose.doseNumber}/{dose.totalDoses}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Bottom Action Button */}
          <div className="fixed bottom-0 left-0 right-0 z-10 w-full border-t border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 p-4 backdrop-blur-sm">
            <button
              onClick={handleCreateReminders}
              className="w-full h-14 rounded-xl bg-primary text-black text-lg font-bold shadow-lg transition-transform active:scale-95"
            >
              Create {schedule.length} Reminders from Schedule
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Schedule;
