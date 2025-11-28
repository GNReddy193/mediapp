// Push Notification Service
// Supports Web Push API and can be extended for Firebase Cloud Messaging (FCM)

const webpush = require('web-push');

// Configure VAPID keys for Web Push
// Generate keys with: npx web-push generate-vapid-keys
if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    'mailto:' + process.env.EMAIL_USER,
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

class NotificationService {
  /**
   * Send push notification to user
   * @param {Object} subscription - Push subscription object
   * @param {Object} payload - Notification payload
   */
  static async sendPushNotification(subscription, payload) {
    try {
      const notificationPayload = JSON.stringify({
        title: payload.title || 'MediBuddy Reminder',
        body: payload.body,
        icon: payload.icon || '/logo192.png',
        badge: '/logo192.png',
        data: payload.data || {},
        actions: payload.actions || []
      });

      await webpush.sendNotification(subscription, notificationPayload);
      return { success: true };
    } catch (error) {
      console.error('Push notification error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send medicine reminder notification
   * @param {Object} subscription - Push subscription
   * @param {Object} reminder - Reminder details
   */
  static async sendMedicineReminder(subscription, reminder) {
    const payload = {
      title: '💊 Medicine Reminder',
      body: `Time to take ${reminder.medicineName} - ${reminder.dosage}`,
      icon: '/logo192.png',
      data: {
        type: 'medicine-reminder',
        reminderId: reminder.id,
        medicineId: reminder.medicineId,
        url: '/reminders'
      },
      actions: [
        { action: 'taken', title: 'Mark as Taken' },
        { action: 'snooze', title: 'Snooze 10 min' }
      ]
    };

    return await this.sendPushNotification(subscription, payload);
  }

  /**
   * Send missed dose alert to caregiver
   * @param {Object} subscription - Caregiver's push subscription
   * @param {Object} data - Alert data
   */
  static async sendMissedDoseAlert(subscription, data) {
    const payload = {
      title: '⚠️ Missed Medication Alert',
      body: `${data.patientName} missed their ${data.medicineName} dose`,
      icon: '/logo192.png',
      data: {
        type: 'missed-dose-alert',
        patientId: data.patientId,
        medicineId: data.medicineId,
        url: '/caregiver'
      }
    };

    return await this.sendPushNotification(subscription, payload);
  }

  /**
   * Send caregiver invitation notification
   * @param {Object} subscription - Push subscription
   * @param {Object} data - Invitation data
   */
  static async sendCaregiverInvite(subscription, data) {
    const payload = {
      title: '👥 Caregiver Invitation',
      body: `${data.patientName} invited you to be their caregiver`,
      icon: '/logo192.png',
      data: {
        type: 'caregiver-invite',
        inviteId: data.inviteId,
        url: '/pending-invites'
      }
    };

    return await this.sendPushNotification(subscription, payload);
  }

  /**
   * Send bulk notifications
   * @param {Array} subscriptions - Array of push subscriptions
   * @param {Object} payload - Notification payload
   */
  static async sendBulkNotifications(subscriptions, payload) {
    const results = await Promise.allSettled(
      subscriptions.map(sub => this.sendPushNotification(sub, payload))
    );

    const successful = results.filter(r => r.status === 'fulfilled' && r.value.success).length;
    const failed = results.length - successful;

    return {
      total: results.length,
      successful,
      failed
    };
  }
}

module.exports = NotificationService;
