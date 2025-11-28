import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function History({ medicines, reminders, adherenceHistory }) {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all'); // all, taken, missed

  // Sort adherence history by date (most recent first)
  const sortedHistory = [...adherenceHistory].sort((a, b) => 
    new Date(b.takenTime) - new Date(a.takenTime)
  );

  // Filter history based on selected filter
  const filteredHistory = selectedFilter === 'all' 
    ? sortedHistory 
    : sortedHistory.filter(record => record.status === selectedFilter);

  // Calculate statistics
  const totalDoses = adherenceHistory.length;
  const takenCount = adherenceHistory.filter(r => r.status === 'taken').length;
  const missedCount = adherenceHistory.filter(r => r.status === 'missed').length;
  const delayedCount = adherenceHistory.filter(r => r.status === 'delayed').length;
  const adherenceRate = totalDoses > 0 ? Math.round(((takenCount + delayedCount) / totalDoses) * 100) : 0;
  const onTimeRate = totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 0;

  // Group history by date
  const groupByDate = (history) => {
    const groups = {};
    history.forEach(record => {
      const date = new Date(record.takenTime).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(record);
    });
    return groups;
  };

  const groupedHistory = groupByDate(filteredHistory);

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
          Medication History
        </h1>
        <div className="w-12"></div>
      </div>

      {/* Statistics Card */}
      <div className="p-4">
        <div className="rounded-xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark p-4 shadow-sm">
          <h2 className="text-text-light dark:text-text-dark text-lg font-bold mb-4">
            Overall Statistics
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-primary/10 rounded-lg">
              <p className="text-3xl font-bold text-primary">{adherenceRate}%</p>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-1">Overall Adherence</p>
            </div>
            <div className="text-center p-3 bg-primary/10 rounded-lg">
              <p className="text-3xl font-bold text-primary">{onTimeRate}%</p>
              <p className="text-sm text-subtext-light dark:text-subtext-dark mt-1">On-Time Rate</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{takenCount}</p>
              <p className="text-xs text-subtext-light dark:text-subtext-dark mt-1">Taken</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-600">{delayedCount}</p>
              <p className="text-xs text-subtext-light dark:text-subtext-dark mt-1">Delayed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-soft-red">{missedCount}</p>
              <p className="text-xs text-subtext-light dark:text-subtext-dark mt-1">Missed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 bg-surface-subtle-light dark:bg-surface-subtle-dark rounded-xl p-1">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`flex-1 py-2 px-4 rounded-lg text-base font-medium transition-colors ${
              selectedFilter === 'all'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedFilter('taken')}
            className={`flex-1 py-2 px-4 rounded-lg text-base font-medium transition-colors ${
              selectedFilter === 'taken'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            Taken
          </button>
          <button
            onClick={() => setSelectedFilter('delayed')}
            className={`flex-1 py-2 px-4 rounded-lg text-base font-medium transition-colors ${
              selectedFilter === 'delayed'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            Delayed
          </button>
          <button
            onClick={() => setSelectedFilter('missed')}
            className={`flex-1 py-2 px-4 rounded-lg text-base font-medium transition-colors ${
              selectedFilter === 'missed'
                ? 'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark shadow-sm'
                : 'text-subtext-light dark:text-subtext-dark'
            }`}
          >
            Missed
          </button>
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 px-4 pb-20">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-6xl text-subtext-light dark:text-subtext-dark mb-4">
              history
            </span>
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              No History Yet
            </h3>
            <p className="text-base text-subtext-light dark:text-subtext-dark max-w-xs">
              Your medication history will appear here once you start taking your medicines.
            </p>
          </div>
        ) : (
          Object.entries(groupedHistory).map(([date, records]) => (
            <div key={date} className="mb-6">
              {/* Date Header */}
              <h3 className="text-base font-bold text-text-light dark:text-text-dark mb-3 px-2">
                {date}
              </h3>

              {/* Records for this date */}
              <div className="space-y-2">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className={`rounded-xl p-4 border-2 ${
                      record.status === 'taken'
                        ? 'bg-primary/10 border-primary/30'
                        : record.status === 'delayed'
                        ? 'bg-yellow-50 border-yellow-300'
                        : 'bg-soft-red/10 border-soft-red/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                          record.status === 'taken'
                            ? 'bg-primary/20 text-primary'
                            : record.status === 'delayed'
                            ? 'bg-yellow-200 text-yellow-700'
                            : 'bg-soft-red/20 text-soft-red'
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">
                          {record.status === 'taken' ? 'check_circle' : record.status === 'delayed' ? 'schedule' : 'cancel'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-bold text-text-light dark:text-text-dark">
                          {record.medicineName}
                        </p>
                        <p className="text-sm text-subtext-light dark:text-subtext-dark mt-1">
                          Scheduled: {new Date(record.scheduledTime).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </p>
                        <p className="text-sm text-subtext-light dark:text-subtext-dark">
                          {record.status === 'taken' ? 'Taken' : record.status === 'delayed' ? 'Taken (delayed)' : 'Marked as missed'}: {new Date(record.takenTime).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </p>
                        {record.status === 'delayed' && record.delayMinutes && (
                          <p className="text-xs text-yellow-700 mt-1">
                            Delayed by {record.delayMinutes} minutes
                          </p>
                        )}
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          record.status === 'taken'
                            ? 'bg-primary text-white'
                            : record.status === 'delayed'
                            ? 'bg-yellow-600 text-white'
                            : 'bg-soft-red text-white'
                        }`}
                      >
                        {record.status === 'taken' ? 'TAKEN' : record.status === 'delayed' ? 'DELAYED' : 'MISSED'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;
