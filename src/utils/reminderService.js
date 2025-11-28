/**
 * Schedule a reminder for medicine
 * @param {Object} reminder - Reminder object with time and medicine details
 */
export function scheduleReminder(reminder) {
  // Request notification permission if not already granted
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  // Calculate time until reminder
  const now = new Date();
  const reminderTime = new Date(reminder.nextDose);
  const timeUntilReminder = reminderTime - now;

  if (timeUntilReminder > 0) {
    setTimeout(() => {
      triggerNotification(reminder);
    }, timeUntilReminder);
  }
}

/**
 * Trigger browser notification
 */
function triggerNotification(reminder) {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification('💊 Medicine Reminder', {
      body: `Time to take ${reminder.medicineName} - ${reminder.dosage}`,
      icon: '💊',
      badge: '💊',
      requireInteraction: true,
      tag: `reminder-${reminder.id}`,
      vibrate: [200, 100, 200]
    });

    // Voice notification if enabled
    if (reminder.voiceEnabled) {
      speakReminder(reminder.medicineName);
    }

    // Play notification sound
    playNotificationSound();

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  }
}

/**
 * Use Web Speech API to speak the reminder
 * @param {string} medicineName - Name of the medicine
 */
export function speakReminder(medicineName) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(
      `It's time to take your medicine: ${medicineName}`
    );
    
    // Configure voice settings for elderly-friendly speech
    utterance.rate = 0.8; // Slower speech rate
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    utterance.lang = 'en-US';

    // Try to use a clear, natural voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Google') || 
      voice.name.includes('Microsoft') ||
      voice.lang === 'en-US'
    );
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    speechSynthesis.speak(utterance);
  }
}

/**
 * Play a notification sound
 */
function playNotificationSound() {
  // Create a simple beep sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    console.error('Audio playback error:', error);
  }
}

/**
 * Check if browser supports notifications
 */
export function checkNotificationSupport() {
  return 'Notification' in window;
}

/**
 * Request notification permission
 */
export async function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return Notification.permission === 'granted';
}

/**
 * Send notification to caregiver (placeholder for backend integration)
 */
export async function notifyCaregiver(caregiverEmail, missedDose) {
  try {
    // This would call your backend API to send email/SMS to caregiver
    const response = await fetch('/api/notify-caregiver', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: caregiverEmail,
        medicine: missedDose.medicineName,
        scheduledTime: missedDose.scheduledTime,
        missedTime: missedDose.takenTime
      })
    });

    return response.ok;
  } catch (error) {
    console.error('Failed to notify caregiver:', error);
    return false;
  }
}
