# Quick Start Guide

## Setup (5 minutes)

1. **Install dependencies**:
```bash
npm install
```

2. **Start the app**:
```bash
npm start
```

3. **Open in browser**: http://localhost:3000

## First Steps

### 1. Add Your First Medicine
- Click "Scan Prescription" OR "My Medicines"
- If scanning: Take/upload a photo, review extracted info
- If manual: Click "Add Medicine Manually"
- Fill in: Name, Dosage, Frequency, Instructions
- Click "Save"

### 2. Set Up a Reminder
- Click "Set Reminders"
- Select your medicine from dropdown
- Choose time (e.g., 9:00 AM)
- Enable "Voice notification" for audio alerts
- Click "Set Reminder"

### 3. Test the Reminder
- When reminder time arrives, you'll get:
  - Browser notification
  - Voice announcement (if enabled)
  - Option to mark as "Taken" or "Missed"

### 4. Monitor Adherence
- Click "Caregiver Dashboard"
- View 7-day adherence rate
- See taken/missed doses
- Add caregiver email for notifications

## Tips

- **Allow notifications**: Click "Allow" when browser asks for permission
- **Voice works best in Chrome/Edge**: Other browsers may have limited support
- **Data is saved locally**: Uses browser localStorage (no account needed)
- **Mobile friendly**: Works on phones and tablets

## Troubleshooting

**Notifications not working?**
- Check browser permissions (Settings > Site Settings > Notifications)
- Ensure you're on HTTPS in production

**Voice not working?**
- Try Chrome or Edge browser
- Check system volume
- Reload the page

**OCR not extracting well?**
- Take clear, well-lit photos
- Ensure text is readable
- You can always edit extracted info manually

## Next Steps

- Customize reminder times for your schedule
- Add all your medications
- Share caregiver dashboard with family
- Test the full workflow for a few days

Need help? Check README.md for full documentation.
