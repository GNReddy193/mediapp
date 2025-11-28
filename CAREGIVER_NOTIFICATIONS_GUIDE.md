# Caregiver Notification System - Complete Guide

## ✅ Feature Complete!

Your app now **automatically notifies caregivers** when a patient misses a dose via **Email** and **SMS**.

## 🔔 How It Works

### Automatic Trigger
When a patient marks a dose as "missed", the system automatically:
1. ✅ Records the missed dose in the database
2. ✅ Looks up all caregivers for that patient
3. ✅ Sends email alerts to all caregivers
4. ✅ Sends SMS alerts to caregivers with phone numbers (if Twilio is configured)

### What Caregivers Receive

#### 📧 Email Alert
A professional HTML email containing:
- **Patient Name**: Who missed the dose
- **Medicine Name**: Which medication was missed
- **Scheduled Time**: When it should have been taken
- **Status**: Clearly marked as "MISSED"
- **Action Button**: Link to caregiver dashboard
- **Timestamp**: Full date and time details

#### 📱 SMS Alert (Optional)
A concise text message:
```
⚠️ MediBuddy Alert: John Doe missed Metformin 500mg scheduled for Nov 28, 8:00 AM. Please check in with them.
```

## 🛠️ Setup Instructions

### Email Notifications (Required)

Already configured in `server/.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**For Gmail:**
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the app password (not your regular password) in `EMAIL_PASSWORD`

### SMS Notifications (Optional)

To enable SMS alerts via Twilio:

1. **Sign up for Twilio**: https://www.twilio.com/try-twilio
   - Free trial includes $15 credit
   - Can send SMS to verified numbers

2. **Get Credentials**:
   - Account SID: Found on Twilio Console dashboard
   - Auth Token: Found on Twilio Console dashboard
   - Phone Number: Get a Twilio phone number

3. **Update `server/.env`**:
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+15551234567
```

4. **Restart Server**:
```bash
cd server
npm start
```

**Note**: If Twilio is not configured, the system will skip SMS and only send emails (no errors).

## 📋 Implementation Details

### Database Schema
Caregivers are linked to patients in the User model:
```javascript
{
  caregivers: [{ type: ObjectId, ref: 'User' }],
  patients: [{ type: ObjectId, ref: 'User' }]
}
```

### API Flow
```javascript
POST /api/adherence
{
  reminder: "reminder_id",
  medicine: "medicine_id",
  medicineName: "Metformin 500mg",
  scheduledTime: "2024-11-28T08:00:00Z",
  takenTime: "2024-11-28T10:00:00Z",
  status: "missed"
}

// Backend automatically:
// 1. Creates adherence record
// 2. Checks if status === 'missed'
// 3. Fetches patient's caregivers
// 4. Sends email to each caregiver
// 5. Sends SMS to caregivers with phone numbers
// 6. Returns success response
```

### Error Handling
- Notifications run asynchronously (don't block the API response)
- If email fails, it logs the error but doesn't crash
- If SMS fails (or Twilio not configured), it logs and continues
- Uses `Promise.allSettled()` to ensure all notifications are attempted

## 🧪 Testing

### Test Email Notifications

1. **Add a caregiver** to a patient account
2. **Create a reminder** for a medicine
3. **Mark the dose as missed**
4. **Check caregiver's email** - should receive alert within seconds

### Test SMS Notifications

1. **Configure Twilio** in `.env`
2. **Add caregiver phone number** in format: `+1234567890`
3. **Mark a dose as missed**
4. **Check caregiver's phone** - should receive SMS

### Manual API Test
```bash
# Record a missed dose (requires auth token)
curl -X POST http://localhost:5000/api/adherence \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reminder": "reminder_id",
    "medicine": "medicine_id",
    "medicineName": "Aspirin 100mg",
    "scheduledTime": "2024-11-28T08:00:00Z",
    "takenTime": "2024-11-28T10:00:00Z",
    "status": "missed"
  }'
```

Check server logs for:
```
✉️ Missed dose alerts sent to 2 caregiver(s)
```

## 📊 Notification Details

### Email Template Features
- ✅ Professional HTML design
- ✅ Color-coded alert (red for missed)
- ✅ Responsive layout
- ✅ Clear call-to-action button
- ✅ All relevant details in table format
- ✅ Branded with MediBuddy

### SMS Template Features
- ✅ Concise (under 160 characters when possible)
- ✅ Includes alert emoji ⚠️
- ✅ Patient name
- ✅ Medicine name
- ✅ Scheduled time
- ✅ Clear action request

## 🔐 Privacy & Security

- ✅ Only caregivers linked to the patient receive alerts
- ✅ Email credentials stored in environment variables
- ✅ Twilio credentials never exposed to frontend
- ✅ Patient data only shared with authorized caregivers
- ✅ All communications use secure protocols (TLS/SSL)

## 🚀 Future Enhancements

### Possible Additions
- **Notification Preferences**: Let caregivers choose email/SMS/both
- **Quiet Hours**: Don't send alerts during night hours
- **Digest Mode**: Send daily summary instead of instant alerts
- **Push Notifications**: Browser/mobile app notifications
- **Escalation**: Send reminder if caregiver doesn't acknowledge
- **Multiple Languages**: Translate alerts based on caregiver preference

## 📝 Code Locations

- **Email Functions**: `server/utils/email.js`
- **Notification Logic**: `server/routes/adherence.js` (POST endpoint)
- **User Model**: `server/models/User.js`
- **Environment Config**: `server/.env`

## ✅ Checklist

- [x] Email notification system implemented
- [x] SMS notification system implemented
- [x] Automatic trigger on missed doses
- [x] Multiple caregivers support
- [x] Error handling and logging
- [x] Professional email template
- [x] Concise SMS template
- [x] Environment configuration
- [x] Documentation complete

## 🎉 Summary

Your caregiver notification system is **fully functional**! When a patient misses a dose:

1. **Instant Email** sent to all caregivers with full details
2. **Instant SMS** sent to caregivers with phone numbers (if Twilio configured)
3. **No manual intervention** required - completely automatic
4. **Reliable delivery** with proper error handling
5. **Professional presentation** with branded templates

The system is production-ready and will help caregivers stay informed about their patients' medication adherence!
