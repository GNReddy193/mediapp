import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function MedicinesList({ medicines, setMedicines }) {
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (medicine) => {
    setEditingId(medicine.id);
    setEditForm({ ...medicine });
  };

  const handleSaveEdit = () => {
    setMedicines(medicines.map(med => 
      med.id === editingId ? editForm : med
    ));
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      setMedicines(medicines.filter(med => med.id !== id));
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="flex h-16 items-center px-4">
          <button 
            onClick={() => navigate('/')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-800 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
          </button>
          <h1 className="flex-1 text-center text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Review Your Medicines
          </h1>
          <div className="h-10 w-10"></div>
        </div>
      </header>

      <main className="flex-1 pb-36">
        {/* Instructions */}
        <p className="px-6 py-4 text-base font-normal leading-relaxed text-slate-600 dark:text-slate-400">
          Please check the details below. Tap on a medicine to edit.
        </p>

        {/* Medicine List */}
        <div className="flex flex-col gap-4 px-4">
          {medicines.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <span className="material-symbols-outlined text-6xl text-slate-400 dark:text-slate-500 mb-4">
                pill
              </span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                No medicines yet
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Scan a prescription to get started
              </p>
            </div>
          ) : (
            medicines.map((medicine) => (
              <div key={medicine.id}>
                {editingId === medicine.id ? (
                  /* Edit Mode */
                  <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800/50">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                      Edit Medicine
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Medicine Name
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2 text-slate-900 dark:text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          value={editForm.name}
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Dosage
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2 text-slate-900 dark:text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          value={editForm.dosage}
                          onChange={(e) => setEditForm({...editForm, dosage: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Frequency
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2 text-slate-900 dark:text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          value={editForm.frequency}
                          onChange={(e) => setEditForm({...editForm, frequency: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          Instructions
                        </label>
                        <textarea
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2 text-slate-900 dark:text-slate-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          rows="3"
                          value={editForm.instructions}
                          onChange={(e) => setEditForm({...editForm, instructions: e.target.value})}
                        />
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button 
                          onClick={handleSaveEdit}
                          className="flex-1 h-12 rounded-xl bg-primary text-black font-bold shadow-lg transition-transform active:scale-[0.98]"
                        >
                          Save Changes
                        </button>
                        <button 
                          onClick={handleCancelEdit}
                          className="flex-1 h-12 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium transition-colors hover:bg-slate-300 dark:hover:bg-slate-600"
                        >
                          Cancel
                        </button>
                      </div>

                      <button
                        onClick={() => handleDelete(medicine.id)}
                        className="w-full h-10 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        Delete Medicine
                      </button>
                    </div>
                  </div>
                ) : (
                  /* View Mode */
                  <div 
                    onClick={() => handleEdit(medicine)}
                    className="flex cursor-pointer items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-800/50"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary dark:bg-primary/30 dark:text-white">
                      <span className="material-symbols-outlined text-3xl">pill</span>
                    </div>
                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-lg font-semibold leading-tight text-slate-900 dark:text-slate-100">
                        {medicine.name}
                      </p>
                      <p className="text-sm font-normal text-slate-500 dark:text-slate-400">
                        {medicine.dosage}{medicine.frequency ? `, ${medicine.frequency}` : ''}
                      </p>
                      {medicine.instructions && (
                        <p className="text-sm font-normal text-slate-500 dark:text-slate-400">
                          {medicine.instructions}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0">
                      <span className="material-symbols-outlined text-2xl text-slate-400 dark:text-slate-500">
                        edit
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-10 w-full border-t border-slate-200/80 bg-background-light/80 p-4 backdrop-blur-sm dark:border-slate-700/80 dark:bg-background-dark/80">
        <div className="flex flex-col items-center gap-3">
          <button 
            onClick={() => navigate('/reminders')}
            className="h-14 w-full rounded-xl bg-primary text-lg font-bold text-black shadow-lg transition-transform active:scale-[0.98]"
          >
            Confirm &amp; Add Medicines
          </button>
          <button 
            onClick={() => navigate('/scan')}
            className="h-12 w-full rounded-xl text-base font-medium text-slate-600 transition-colors hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-slate-700/50"
          >
            Scan Again
          </button>
        </div>
      </footer>
    </div>
  );
}

export default MedicinesList;
