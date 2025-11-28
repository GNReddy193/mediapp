const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Send caregiver invitation email
exports.sendInviteEmail = async ({ to, patientName, inviteToken }) => {
  const transporter = createTransporter();

  const inviteUrl = `${process.env.FRONTEND_URL}/accept-invite/${inviteToken}`;

  const mailOptions = {
    from: `MediBuddy <${process.env.EMAIL_USER}>`,
    to,
    subject: `${patientName} invited you to be their caregiver on MediBuddy`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #13ec5b;">You've been invited to MediBuddy!</h2>
        <p>Hi there,</p>
        <p><strong>${patientName}</strong> has invited you to be their caregiver on MediBuddy.</p>
        <p>As a caregiver, you'll be able to:</p>
        <ul>
          <li>Monitor medication adherence</li>
          <li>Receive alerts for missed doses</li>
          <li>Help manage medication schedules</li>
        </ul>
        <p>
          <a href="${inviteUrl}" style="display: inline-block; padding: 12px 24px; background-color: #13ec5b; color: #000; text-decoration: none; border-radius: 8px; font-weight: bold;">
            Accept Invitation
          </a>
        </p>
        <p style="color: #666; font-size: 14px;">
          This invitation will expire in 7 days.
        </p>
        <p style="color: #666; font-size: 14px;">
          If you didn't expect this invitation, you can safely ignore this email.
        </p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #999; font-size: 12px;">
          MediBuddy - Your partner for simple and safe medication management
        </p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send missed dose alert to caregivers
exports.sendMissedDoseAlert = async ({ caregiverEmail, patientName, medicineName, scheduledTime }) => {
  const transporter = createTransporter();

  const formattedTime = new Date(scheduledTime).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const mailOptions = {
    from: `MediBuddy Alerts <${process.env.EMAIL_USER}>`,
    to: caregiverEmail,
    subject: `⚠️ Missed Dose Alert: ${patientName} - ${medicineName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #fee; border-left: 4px solid #f44; padding: 16px; border-radius: 8px;">
          <h2 style="color: #c00; margin-top: 0;">⚠️ Missed Dose Alert</h2>
        </div>
        
        <div style="padding: 20px 0;">
          <p style="font-size: 16px; margin-bottom: 20px;">
            <strong>${patientName}</strong> has missed a scheduled medication dose.
          </p>
          
          <div style="background-color: #f9f9f9; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666; font-weight: bold;">Patient:</td>
                <td style="padding: 8px 0;">${patientName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-weight: bold;">Medicine:</td>
                <td style="padding: 8px 0;">${medicineName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-weight: bold;">Scheduled Time:</td>
                <td style="padding: 8px 0;">${formattedTime}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-weight: bold;">Status:</td>
                <td style="padding: 8px 0; color: #c00; font-weight: bold;">MISSED</td>
              </tr>
            </table>
          </div>

          <p style="color: #666; font-size: 14px;">
            Please check in with ${patientName} to ensure they are following their medication schedule.
          </p>

          <p>
            <a href="${process.env.FRONTEND_URL}/caregiver-dashboard" style="display: inline-block; padding: 12px 24px; background-color: #13ec5b; color: #000; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 10px;">
              View Dashboard
            </a>
          </p>
        </div>

        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #999; font-size: 12px;">
          You're receiving this alert because you're a caregiver for ${patientName} on MediBuddy.
        </p>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send SMS alert for missed dose
exports.sendMissedDoseSMS = async ({ caregiverPhone, patientName, medicineName, scheduledTime }) => {
  // Only send SMS if Twilio is configured
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_PHONE_NUMBER) {
    console.log('⚠️ Twilio not configured, skipping SMS');
    return;
  }

  const twilio = require('twilio');
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

  const formattedTime = new Date(scheduledTime).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const message = `⚠️ MediBuddy Alert: ${patientName} missed ${medicineName} scheduled for ${formattedTime}. Please check in with them.`;

  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: caregiverPhone
  });
};
