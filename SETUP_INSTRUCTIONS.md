# MediBuddy Setup - MongoDB Required

## ⚠️ MongoDB Connection Issue

The backend server needs MongoDB to run. You have two options:

---

## Option 1: MongoDB Atlas (Cloud - Recommended) ✅

**Quick Setup (5 minutes):**

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster (M0 Sandbox)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Replace `<password>` with your database password
7. Add `/medibuddy` at the end

**Update server/.env:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medibuddy?retryWrites=true&w=majority
```

8. Restart the backend server

---

## Option 2: Local MongoDB Installation

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Install MongoDB Community Server
3. Start MongoDB service:
   ```bash
   net start MongoDB
   ```
4. Backend will connect automatically to `mongodb://localhost:27017/medibuddy`

---

## Current Status

✅ Frontend dependencies installed
✅ Backend dependencies installed  
✅ Environment files configured
✅ VAPID keys generated for push notifications
✅ Backend server started (waiting for MongoDB)
❌ MongoDB connection needed

---

## Next Steps After MongoDB Setup

1. Backend will automatically connect
2. Start frontend: `npm start`
3. Open http://localhost:3000
4. Test all features

---

## Quick Test Commands

**Test backend health:**
```bash
curl http://localhost:5000/api/health
```

**Test frontend:**
```bash
npm start
```

---

**Need help?** Let me know which MongoDB option you prefer and I can guide you through it!
