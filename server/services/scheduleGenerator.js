/**
 * Medicine Schedule Generator Service
 * Automatically generates personalized daily schedules based on medicine frequency
 */

class ScheduleGenerator {
  /**
   * Default time slots for different frequencies
   */
  static TIME_SLOTS = {
    morning: { hour: 8, minute: 0, label: 'Morning' },
    noon: { hour: 12, minute: 0, label: 'Noon' },
    afternoon: { hour: 15, minute: 0, label: 'Afternoon' },
    evening: { hour: 18, minute: 0, label: 'Evening' },
    night: { hour: 21, minute: 0, label: 'Night' },
    bedtime: { hour: 22, minute: 0, label: 'Bedtime' }
  };

  /**
   * Parse frequency text and determine how many times per day
   * @param {string} frequency - Frequency text from OCR
   * @returns {Object} - Parsed frequency info
   */
  static parseFrequency(frequency) {
    if (!frequency) return { timesPerDay: 1, interval: 24 };

    const text = frequency.toLowerCase();

    // Once daily
    if (text.includes('once') || text.includes('1 time') || text.includes('daily')) {
      return { timesPerDay: 1, interval: 24, slots: ['morning'] };
    }

    // Twice daily
    if (text.includes('twice') || text.includes('2 time') || text.includes('bid')) {
      return { timesPerDay: 2, interval: 12, slots: ['morning', 'evening'] };
    }

    // Three times daily
    if (text.includes('thrice') || text.includes('3 time') || text.includes('tid')) {
      return { timesPerDay: 3, interval: 8, slots: ['morning', 'noon', 'evening'] };
    }

    // Four times daily
    if (text.includes('four') || text.includes('4 time') || text.includes('qid')) {
      return { timesPerDay: 4, interval: 6, slots: ['morning', 'noon', 'evening', 'bedtime'] };
    }

    // Every X hours
    const hoursMatch = text.match(/every (\d+) hour/);
    if (hoursMatch) {
      const hours = parseInt(hoursMatch[1]);
      return { timesPerDay: Math.floor(24 / hours), interval: hours };
    }

    // Default to once daily
    return { timesPerDay: 1, interval: 24, slots: ['morning'] };
  }

  /**
   * Parse instructions to determine timing preferences
   * @param {string} instructions - Instructions from OCR
   * @returns {Object} - Timing preferences
   */
  static parseInstructions(instructions) {
    if (!instructions) return {};

    const text = instructions.toLowerCase();
    const preferences = {};

    // Meal timing
    if (text.includes('before meal') || text.includes('before food')) {
      preferences.mealTiming = 'before';
      preferences.mealOffset = -30; // 30 minutes before
    } else if (text.includes('after meal') || text.includes('after food')) {
      preferences.mealTiming = 'after';
      preferences.mealOffset = 30; // 30 minutes after
    } else if (text.includes('with meal') || text.includes('with food')) {
      preferences.mealTiming = 'with';
      preferences.mealOffset = 0;
    }

    // Time of day
    if (text.includes('morning')) preferences.preferredSlot = 'morning';
    if (text.includes('evening')) preferences.preferredSlot = 'evening';
    if (text.includes('night') || text.includes('bedtime')) preferences.preferredSlot = 'bedtime';
    if (text.includes('empty stomach')) preferences.emptyStomach = true;

    return preferences;
  }

  /**
   * Generate schedule for a single medicine
   * @param {Object} medicine - Medicine object with name, dosage, frequency, instructions
   * @returns {Array} - Array of scheduled doses
   */
  static generateMedicineSchedule(medicine) {
    const frequencyInfo = this.parseFrequency(medicine.frequency);
    const preferences = this.parseInstructions(medicine.instructions);
    const schedule = [];

    // If specific slots are defined, use them
    if (frequencyInfo.slots) {
      frequencyInfo.slots.forEach((slot, index) => {
        const timeSlot = this.TIME_SLOTS[slot];
        schedule.push({
          medicineId: medicine.id || medicine._id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          time: `${timeSlot.hour.toString().padStart(2, '0')}:${timeSlot.minute.toString().padStart(2, '0')}`,
          timeSlot: timeSlot.label,
          hour: timeSlot.hour,
          minute: timeSlot.minute,
          doseNumber: index + 1,
          totalDoses: frequencyInfo.timesPerDay,
          instructions: medicine.instructions,
          preferences
        });
      });
    } else {
      // Generate evenly spaced doses
      const startHour = preferences.preferredSlot === 'evening' ? 18 : 8;
      
      for (let i = 0; i < frequencyInfo.timesPerDay; i++) {
        const hour = (startHour + (i * frequencyInfo.interval)) % 24;
        const minute = 0;

        schedule.push({
          medicineId: medicine.id || medicine._id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
          timeSlot: this.getTimeSlotLabel(hour),
          hour,
          minute,
          doseNumber: i + 1,
          totalDoses: frequencyInfo.timesPerDay,
          instructions: medicine.instructions,
          preferences
        });
      }
    }

    return schedule;
  }

  /**
   * Generate complete daily schedule for all medicines
   * @param {Array} medicines - Array of medicine objects
   * @returns {Object} - Complete daily schedule organized by time
   */
  static generateDailySchedule(medicines) {
    const allSchedules = [];

    // Generate schedule for each medicine
    medicines.forEach(medicine => {
      const medicineSchedule = this.generateMedicineSchedule(medicine);
      allSchedules.push(...medicineSchedule);
    });

    // Sort by time
    allSchedules.sort((a, b) => {
      if (a.hour !== b.hour) return a.hour - b.hour;
      return a.minute - b.minute;
    });

    // Group by time slot
    const groupedSchedule = {
      morning: [],
      noon: [],
      afternoon: [],
      evening: [],
      night: [],
      bedtime: []
    };

    allSchedules.forEach(dose => {
      const slot = this.getTimeSlotKey(dose.hour);
      if (groupedSchedule[slot]) {
        groupedSchedule[slot].push(dose);
      }
    });

    return {
      schedule: allSchedules,
      groupedBySlot: groupedSchedule,
      totalDoses: allSchedules.length,
      medicineCount: medicines.length,
      generatedAt: new Date().toISOString()
    };
  }

  /**
   * Get time slot label based on hour
   */
  static getTimeSlotLabel(hour) {
    if (hour >= 6 && hour < 11) return 'Morning';
    if (hour >= 11 && hour < 14) return 'Noon';
    if (hour >= 14 && hour < 17) return 'Afternoon';
    if (hour >= 17 && hour < 20) return 'Evening';
    if (hour >= 20 && hour < 22) return 'Night';
    return 'Bedtime';
  }

  /**
   * Get time slot key based on hour
   */
  static getTimeSlotKey(hour) {
    if (hour >= 6 && hour < 11) return 'morning';
    if (hour >= 11 && hour < 14) return 'noon';
    if (hour >= 14 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 20) return 'evening';
    if (hour >= 20 && hour < 22) return 'night';
    return 'bedtime';
  }

  /**
   * Create reminders from schedule
   * @param {Object} schedule - Generated schedule
   * @param {string} userId - User ID
   * @returns {Array} - Array of reminder objects ready for database
   */
  static createRemindersFromSchedule(schedule, userId) {
    return schedule.schedule.map(dose => {
      const nextDose = new Date();
      nextDose.setHours(dose.hour, dose.minute, 0, 0);
      
      // If time has passed today, set for tomorrow
      if (nextDose < new Date()) {
        nextDose.setDate(nextDose.getDate() + 1);
      }

      return {
        user: userId,
        medicine: dose.medicineId,
        time: dose.time,
        timeSlot: dose.timeSlot,
        doseCount: 1,
        voiceEnabled: true,
        repeatDaily: true,
        nextDose: nextDose,
        isActive: true
      };
    });
  }
}

module.exports = ScheduleGenerator;
