import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function ReviewPrescription({ medicines, setMedicines }) {
  const navigate = useNavigate();
  const location = useLocation();
  const extractedMedicines = location.state?.extractedMedicines || [];
  
  const [reviewMedicines, setReviewMedicines] = useState(extractedMedicines);

  const handleFieldChange = (index, field, value) => {
    const updated = [...reviewMedicines];
    updated[index] = {
      ...updated[index],
      [field]: value
    };
    setReviewMedicines(updated);
  };

  const handleRemoveMedicine = (index) => {
    const updated = reviewMedicines.filter((_, i) => i !== index);
    setReviewMedicines(updated);
  };

  const handleSaveAll = () => {
    const newMedicines = reviewMedicines.map(med => ({
      id: Date.now() + Math.random(),
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      instructions: med.instructions,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      prescriptionImage: null,
      addedDate: new Date().toISOString()
    }));
    
    setMedicines([...medicines, ...newMedicines]);
    navigate('/medicines');
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceBadge = (confidence) => {
    if (confidence >= 80) return { text: 'High', bg: 'bg-green-100', color: 'text-green-700' };
    if (confidence >= 60) return { text: 'Medium', bg: 'bg-yellow-100', color: 'text-yellow-700' };
    return { text: 'Low', bg: 'bg-red-100', color: 'text-red-700' };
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
          Review Extracted Data
        </h1>
        <div className="w-12"></div>
      </div>

      {/* Info Banner */}
      <div className="p-4">
        <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">info</span>
            <div className="flex-1">
              <p className="text-sm text-blue-900 dark:text-blue-100 font-medium">
                Please review and correct the extracted information
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                Fields marked with low confidence may need correction
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Extracted Medicines List */}
      <div className="flex-1 px-4 pb-24">
        {reviewMedicines.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-6xl text-subtext-light dark:text-subtext-dark mb-4">
              description
            </span>
            <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
              No Data Extracted
            </h3>
            <p className="text-base text-subtext-light dark:text-subtext-dark max-w-xs">
              Try scanning again or add medicines manually
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewMedicines.map((medicine, index) => {
              const badge = getConfidenceBadge(medicine.confidence?.overall || 0);
              
              return (
                <div
                  key={index}
                  className="rounded-xl border-2 border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4"
                >
                  {/* Header with confidence */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-2xl">medication</span>
                      <span className="text-sm font-bold text-text-light dark:text-text-dark">
                        Medicine {index + 1}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${badge.bg} ${badge.color} font-medium`}>
                        {badge.text} Confidence
                      </span>
                      <button
                        onClick={() => handleRemoveMedicine(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </div>

                  {/* Medicine Name */}
                  <div className="mb-3">
                    <label className="text-sm font-medium text-subtext-light dark:text-subtext-dark mb-1 flex items-center gap-2">
                      Medicine Name
                      {medicine.corrections?.name && (
                        <span className="text-xs text-yellow-600 dark:text-yellow-400">(Auto-corrected)</span>
                      )}
                      <span className={`text-xs ${getConfidenceColor(medicine.confidence?.name || 0)}`}>
                        {medicine.confidence?.name || 0}%
                      </span>
                    </label>
                    <input
                      type="text"
                      value={medicine.name}
                      onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark text-base"
                      placeholder="Enter medicine name"
                    />
                  </div>

                  {/* Dosage */}
                  <div className="mb-3">
                    <label className="text-sm font-medium text-subtext-light dark:text-subtext-dark mb-1 flex items-center gap-2">
                      Dosage
                      <span className={`text-xs ${getConfidenceColor(medicine.confidence?.dosage || 0)}`}>
                        {medicine.confidence?.dosage || 0}%
                      </span>
                    </label>
                    <input
                      type="text"
                      value={medicine.dosage}
                      onChange={(e) => handleFieldChange(index, 'dosage', e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark text-base"
                      placeholder="e.g., 500mg"
                    />
                  </div>

                  {/* Frequency */}
                  <div className="mb-3">
                    <label className="text-sm font-medium text-subtext-light dark:text-subtext-dark mb-1 flex items-center gap-2">
                      Frequency
                      <span className={`text-xs ${getConfidenceColor(medicine.confidence?.frequency || 0)}`}>
                        {medicine.confidence?.frequency || 0}%
                      </span>
                    </label>
                    <input
                      type="text"
                      value={medicine.frequency}
                      onChange={(e) => handleFieldChange(index, 'frequency', e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark text-base"
                      placeholder="e.g., Twice daily"
                    />
                  </div>

                  {/* Instructions */}
                  <div>
                    <label className="text-sm font-medium text-subtext-light dark:text-subtext-dark mb-1">
                      Instructions
                    </label>
                    <textarea
                      value={medicine.instructions}
                      onChange={(e) => handleFieldChange(index, 'instructions', e.target.value)}
                      className="w-full h-20 px-4 py-2 rounded-xl border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark text-base resize-none"
                      placeholder="Special instructions"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Action Buttons */}
      {reviewMedicines.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark p-4">
          <div className="flex gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex-1 h-14 rounded-xl border-2 border-border-light dark:border-border-dark text-text-light dark:text-text-dark font-bold text-lg hover:bg-surface-subtle-light dark:hover:bg-surface-subtle-dark transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveAll}
              className="flex-1 h-14 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              Save All ({reviewMedicines.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReviewPrescription;
