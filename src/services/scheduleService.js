import api from './api';

/**
 * Schedule API Service
 */
export const scheduleAPI = {
  /**
   * Generate personalized daily schedule from medicines
   * @param {Array} medicineIds - Optional array of medicine IDs
   */
  generate: (medicineIds = null) => {
    return api.post('/schedule/generate', { medicineIds });
  },

  /**
   * Get current daily schedule
   */
  getSchedule: () => {
    return api.get('/schedule');
  },

  /**
   * Create reminders from current schedule
   */
  createReminders: () => {
    return api.post('/schedule/create-reminders');
  },

  /**
   * Get next upcoming dose
   */
  getNextDose: () => {
    return api.get('/schedule/next-dose');
  },

  /**
   * Clear schedule
   */
  clearSchedule: () => {
    return api.delete('/schedule');
  }
};

/**
 * Client-side schedule generator (fallback when offline)
 */
export class ClientScheduleGenerator {
  static TIME_SLOTS = {
    morning: { hour: 8, minute: 0 },
    noon: { hour: 12, minute: 0 },
    afternoon: { hour: 15, minute: 0 },
    evening: { hour: 18, minute: 0 },
    night: { hour: 21, minute: 0 },
    bedtime: { hour: 22, minute: 0 }
  };

  static parseFrequency(frequency) {
    if (!frequency) return { timesPerDay: 1, slots: ['morning'] };

    const text = frequency.toLowerCase();

    if (text.includes('once') || text.includes('1 time')) {
      return { timesPerDay: 1, slots: ['morning'] };
    }
    if (text.includes('twice') || text.includes('2 time')) {
      return { timesPerDay: 2, slots: ['morning', 'evening'] };
    }
    if (text.includes('thrice') || text.includes('3 time')) {
      return { timesPerDay: 3, slots: ['morning', 'noon', 'evening'] };
    }
    if (text.includes('four') || text.includes('4 time')) {
      return { timesPerDay: 4, slots: ['morning', 'noon', 'evening', 'bedtime'] };
    }

    return { timesPerDay: 1, slots: ['morning'] };
  }

  static generateSchedule(medicines) {
    const schedule = [];

    medicines.forEach(medicine => {
      const frequencyInfo = this.parseFrequency(medicine.frequency);

      frequencyInfo.slots.forEach((slot, index) => {
        const timeSlot = this.TIME_SLOTS[slot];
        schedule.push({
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          time: `${timeSlot.hour.toString().padStart(2, '0')}:${timeSlot.minute.toString().padStart(2, '0')}`,
          timeSlot: slot.charAt(0).toUpperCase() + slot.slice(1),
          hour: timeSlot.hour,
          minute: timeSlot.minute,
          doseNumber: index + 1,
          totalDoses: frequencyInfo.timesPerDay,
          instructions: medicine.instructions
        });
      });
    });

    // Sort by time
    schedule.sort((a, b) => {
      if (a.hour !== b.hour) return a.hour - b.hour;
      return a.minute - b.minute;
    });

    return schedule;
  }
}

export default scheduleAPI;
