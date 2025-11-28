# MongoDB Setup Guide

Your backend is ready to connect to MongoDB! Choose one option below:

## Option 1: MongoDB Atlas (Cloud - Easiest) ⭐

1. **Create Account**: Go to https://www.mongodb.com/cloud/atlas/register
2. **Create Cluster**: 
   - Choose FREE tier (M0)
   - Select a region close to you
   - Click "Create Cluster"
3. **Setup Access**:
   - Click "Database Access" → Add user (save username/password)
   - Click "Network Access" → Add IP Address → "Allow Access from Anywhere" (0.0.0.0/0)
4. **Get Connection String**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
5. **Update `.env`**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medibuddy
   ```
   Replace `username`, `password`, and `cluster` with your values

## Option 2: Local MongoDB (Windows)

1. **Download**: https://www.mongodb.com/try/download/community
2. **Install**: Run installer with default settings
3. **Start Service**:
   ```powershell
   net start MongoDB
   ```
4. **Verify**: Your `.env` already has the correct local URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/medibuddy
   ```

## Start the Server

```bash
cd server
npm start
```

You should see: `✅ MongoDB Connected: ...`

## Test the API

Open browser: http://localhost:5000/api/health

Should return:
```json
{
  "status": "OK",
  "message": "MediBuddy API is running"
}
```

## Troubleshooting

**Connection refused error?**
- MongoDB Atlas: Check username/password and IP whitelist
- Local: Make sure MongoDB service is running (`net start MongoDB`)

**Can't connect to Atlas?**
- Verify network access allows your IP
- Check connection string format
- Ensure password doesn't contain special characters (or URL encode them)
