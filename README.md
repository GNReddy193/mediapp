# 💊 Medicine Reminder App

An elderly-friendly web application for managing medications with AI-powered prescription scanning, voice reminders, and caregiver monitoring.

## Features

- 📸 **Scan Prescriptions**: Upload or capture prescription images with OCR extraction
- 💊 **Medicine Management**: Add, edit, and track all medications
- 🔔 **Smart Reminders**: Set up voice-enabled reminders with notifications
- 👥 **Caregiver Dashboard**: Monitor adherence and get alerts for missed doses
- 🎯 **Adherence Tracking**: Track medication history and compliance rates
- 🗣️ **Voice Notifications**: Text-to-speech reminders for accessibility

## Tech Stack

- **Frontend**: React.js 18
- **Routing**: React Router v6
- **OCR**: Tesseract.js
- **Icons**: Lucide React
- **Voice**: Web Speech API
- **Notifications**: Web Notifications API
- **Storage**: LocalStorage (can be upgraded to backend)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── pages/              # Main application screens
│   ├── Home.js         # Dashboard with quick actions
│   ├── ScanPrescription.js  # OCR scanning interface
│   ├── MedicinesList.js     # Medicine management
│   ├── ReminderSetup.js     # Reminder configuration
│   └── CaregiverDashboard.js # Monitoring interface
├── utils/              # Utility functions
│   ├── ocrService.js   # OCR and text extraction
│   └── reminderService.js   # Notification handling
├── App.js              # Main app component with routing
├── App.css             # Global styles
└── index.js            # Entry point
```

## Usage

### 1. Scan a Prescription
- Click "Scan Prescription" on home screen
- Take a photo or upload an image
- Review and edit extracted medicine details
- Save to your medicines list

### 2. Set Reminders
- Go to "Set Reminders"
- Select a medicine and time
- Enable voice notifications if desired
- Mark doses as taken or missed

### 3. Monitor Adherence
- Access "Caregiver Dashboard"
- View 7-day adherence statistics
- Set up caregiver email notifications
- Review missed and taken doses

## Accessibility Features

- Large, high-contrast buttons (60px minimum height)
- Clear, readable fonts (18px base size)
- Voice notifications for reminders
- Simple navigation with 5 main screens
- Color-coded status indicators

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

**Note**: Notification and Speech APIs require HTTPS in production.

## Future Enhancements

- Backend API integration for data sync
- AI chat for medicine information
- Multi-user support
- SMS notifications for caregivers
- Medicine interaction warnings
- Refill reminders
- Integration with pharmacy systems

## License

MIT
