# MediBuddy Backend API

Backend REST API for the MediBuddy Medicine Reminder Application.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Nodemailer** - Email service
- **Bcrypt** - Password hashing

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the server directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/medibuddy
JWT_SECRET=your_secret_key_here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
FRONTEND_URL=http://localhost:3000
```

### 3. Install MongoDB

**Option A: Local MongoDB**
- Download and install from https://www.mongodb.com/try/download/community
- Start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string and update MONGODB_URI in .env

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### Medicines
- `GET /api/medicines` - Get all medicines
- `POST /api/medicines` - Add new medicine
- `PUT /api/medicines/:id` - Update medicine
- `DELETE /api/medicines/:id` - Delete medicine

### Reminders
- `GET /api/reminders` - Get all reminders
- `POST /api/reminders` - Create reminder
- `PUT /api/reminders/:id` - Update reminder
- `DELETE /api/reminders/:id` - Delete reminder

### Adherence
- `GET /api/adherence` - Get adherence history
- `POST /api/adherence` - Record adherence
- `GET /api/adherence/stats` - Get statistics

### Caregivers
- `POST /api/caregivers/invite` - Send invitation
- `GET /api/caregivers/invites` - Get pending invites
- `POST /api/caregivers/invites/:id/resend` - Resend invite
- `DELETE /api/caregivers/invites/:id` - Cancel invite
- `GET /api/caregivers` - Get all caregivers

## Testing the API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get Medicines (with token):**
```bash
curl http://localhost:5000/api/medicines \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Import the API endpoints
2. Set Authorization header: `Bearer YOUR_TOKEN`
3. Test all endpoints

## Project Structure

```
server/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   └── auth.js              # JWT authentication
├── models/
│   ├── User.js              # User model
│   ├── Medicine.js          # Medicine model
│   ├── Reminder.js          # Reminder model
│   ├── AdherenceRecord.js   # Adherence tracking
│   └── CaregiverInvite.js   # Caregiver invitations
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── users.js             # User routes
│   ├── medicines.js         # Medicine routes
│   ├── reminders.js         # Reminder routes
│   ├── adherence.js         # Adherence routes
│   └── caregivers.js        # Caregiver routes
├── utils/
│   └── email.js             # Email utilities
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Dependencies
├── README.md                # This file
└── server.js                # Entry point
```

## Next Steps

1. **Connect Frontend**: Update frontend API calls to use this backend
2. **Add File Upload**: Implement prescription image upload
3. **Add Push Notifications**: Integrate Firebase for mobile notifications
4. **Add Tests**: Write unit and integration tests
5. **Deploy**: Deploy to Heroku, AWS, or other cloud platform

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

**Email Not Sending:**
- Check EMAIL_* variables in .env
- For Gmail, use App Password (not regular password)
- Enable "Less secure app access" or use OAuth2

**Port Already in Use:**
- Change PORT in .env
- Kill process using port 5000: `npx kill-port 5000`

## License

MIT
