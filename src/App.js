import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import HomeNav from './pages/HomeNav';
import ScanPrescription from './pages/ScanPrescription';
import ReviewPrescription from './pages/ReviewPrescription';
import MedicinesList from './pages/MedicinesList';
import ReminderSetup from './pages/ReminderSetup';
import CaregiverDashboard from './pages/CaregiverDashboard';
import AddCaregiver from './pages/AddCaregiver';
import InvitationSent from './pages/InvitationSent';
import PendingInvites from './pages/PendingInvites';
import History from './pages/History';
import Schedule from './pages/Schedule';
import FullReport from './pages/FullReport';
import './App.css';

function App() {
  const [medicines, setMedicines] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [adherenceHistory, setAdherenceHistory] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMedicines = localStorage.getItem('medicines');
    const savedReminders = localStorage.getItem('reminders');
    const savedHistory = localStorage.getItem('adherenceHistory');
    
    if (savedMedicines) setMedicines(JSON.parse(savedMedicines));
    if (savedReminders) setReminders(JSON.parse(savedReminders));
    if (savedHistory) setAdherenceHistory(JSON.parse(savedHistory));
  }, []);

  // Save medicines to localStorage
  useEffect(() => {
    localStorage.setItem('medicines', JSON.stringify(medicines));
  }, [medicines]);

  // Save reminders to localStorage
  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders));
  }, [reminders]);

  // Save adherence history to localStorage
  useEffect(() => {
    localStorage.setItem('adherenceHistory', JSON.stringify(adherenceHistory));
  }, [adherenceHistory]);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home medicines={medicines} reminders={reminders} />} />
          <Route path="/home" element={<HomeNav medicines={medicines} reminders={reminders} />} />
          <Route 
            path="/scan" 
            element={<ScanPrescription medicines={medicines} setMedicines={setMedicines} />} 
          />
          <Route 
            path="/review-prescription" 
            element={<ReviewPrescription medicines={medicines} setMedicines={setMedicines} />} 
          />
          <Route 
            path="/medicines" 
            element={<MedicinesList medicines={medicines} setMedicines={setMedicines} />} 
          />
          <Route 
            path="/reminders" 
            element={
              <ReminderSetup 
                medicines={medicines} 
                reminders={reminders} 
                setReminders={setReminders}
                adherenceHistory={adherenceHistory}
                setAdherenceHistory={setAdherenceHistory}
              />
            } 
          />
          <Route 
            path="/caregiver" 
            element={
              <CaregiverDashboard 
                medicines={medicines} 
                reminders={reminders}
                adherenceHistory={adherenceHistory}
              />
            } 
          />
          <Route path="/add-caregiver" element={<AddCaregiver />} />
          <Route path="/invitation-sent" element={<InvitationSent />} />
          <Route path="/pending-invites" element={<PendingInvites />} />
          <Route 
            path="/history" 
            element={
              <History 
                medicines={medicines} 
                reminders={reminders}
                adherenceHistory={adherenceHistory}
              />
            } 
          />
          <Route 
            path="/full-report" 
            element={
              <FullReport 
                adherenceHistory={adherenceHistory}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
