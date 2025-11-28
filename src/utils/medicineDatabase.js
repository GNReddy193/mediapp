// Common medicine names database for validation and auto-correction
export const COMMON_MEDICINES = [
  // Diabetes medications
  'Metformin', 'Glipizide', 'Glyburide', 'Insulin', 'Sitagliptin', 'Pioglitazone',
  
  // Blood pressure medications
  'Lisinopril', 'Amlodipine', 'Losartan', 'Atenolol', 'Metoprolol', 'Hydrochlorothiazide',
  
  // Heart medications
  'Aspirin', 'Clopidogrel', 'Warfarin', 'Atorvastatin', 'Simvastatin', 'Rosuvastatin',
  
  // Pain relievers
  'Ibuprofen', 'Acetaminophen', 'Naproxen', 'Diclofenac', 'Tramadol',
  
  // Antibiotics
  'Amoxicillin', 'Azithromycin', 'Ciprofloxacin', 'Doxycycline', 'Cephalexin',
  
  // Vitamins & Supplements
  'Vitamin D', 'Vitamin B12', 'Vitamin C', 'Calcium', 'Iron', 'Folic Acid',
  
  // Thyroid medications
  'Levothyroxine', 'Synthroid',
  
  // Stomach medications
  'Omeprazole', 'Pantoprazole', 'Ranitidine', 'Famotidine',
  
  // Asthma medications
  'Albuterol', 'Montelukast', 'Fluticasone'
];

// Valid dosage units
export const VALID_DOSAGE_UNITS = ['mg', 'mcg', 'g', 'ml', 'tablet', 'capsule', 'tab', 'cap', 'IU', 'unit'];

// Valid frequency patterns
export const VALID_FREQUENCIES = [
  'Once daily',
  'Twice daily',
  'Three times daily',
  'Four times daily',
  'Every 4 hours',
  'Every 6 hours',
  'Every 8 hours',
  'Every 12 hours',
  'As needed',
  'Before meals',
  'After meals',
  'At bedtime',
  'In the morning',
  'In the evening'
];

/**
 * Calculate Levenshtein distance between two strings
 * Used for fuzzy matching medicine names
 */
function levenshteinDistance(str1, str2) {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = [];

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1].toLowerCase() === str2[j - 1].toLowerCase() ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[len1][len2];
}

/**
 * Find the closest matching medicine name from the database
 * @param {string} input - The extracted medicine name
 * @returns {object} - { corrected: string, confidence: number, original: string }
 */
export function correctMedicineName(input) {
  if (!input || input.length < 2) {
    return { corrected: input, confidence: 0, original: input };
  }

  let bestMatch = null;
  let bestDistance = Infinity;

  for (const medicine of COMMON_MEDICINES) {
    const distance = levenshteinDistance(input, medicine);
    const maxLength = Math.max(input.length, medicine.length);
    
    if (distance < bestDistance) {
      bestDistance = distance;
      bestMatch = medicine;
    }
  }

  // Calculate confidence score (0-100)
  const maxLength = Math.max(input.length, bestMatch.length);
  const confidence = Math.round(((maxLength - bestDistance) / maxLength) * 100);

  // Only suggest correction if confidence is reasonable
  if (confidence >= 60) {
    return {
      corrected: bestMatch,
      confidence: confidence,
      original: input,
      needsReview: confidence < 80
    };
  }

  return {
    corrected: input,
    confidence: 0,
    original: input,
    needsReview: true
  };
}

/**
 * Validate dosage format
 * @param {string} dosage - The dosage string
 * @returns {object} - { isValid: boolean, normalized: string, confidence: number }
 */
export function validateDosage(dosage) {
  if (!dosage) {
    return { isValid: false, normalized: '', confidence: 0 };
  }

  // Extract number and unit
  const match = dosage.match(/(\d+(?:\.\d+)?)\s*([a-zA-Z]+)/);
  
  if (!match) {
    return { isValid: false, normalized: dosage, confidence: 0 };
  }

  const [, amount, unit] = match;
  const normalizedUnit = unit.toLowerCase();

  // Check if unit is valid
  const isValidUnit = VALID_DOSAGE_UNITS.some(validUnit => 
    normalizedUnit.includes(validUnit.toLowerCase())
  );

  if (isValidUnit) {
    return {
      isValid: true,
      normalized: `${amount}${normalizedUnit}`,
      confidence: 100
    };
  }

  return {
    isValid: false,
    normalized: dosage,
    confidence: 50
  };
}

/**
 * Validate and normalize frequency
 * @param {string} frequency - The frequency string
 * @returns {object} - { isValid: boolean, normalized: string, confidence: number }
 */
export function validateFrequency(frequency) {
  if (!frequency) {
    return { isValid: false, normalized: 'As directed', confidence: 0 };
  }

  const lowerFreq = frequency.toLowerCase();

  // Find best matching frequency
  for (const validFreq of VALID_FREQUENCIES) {
    if (lowerFreq.includes(validFreq.toLowerCase())) {
      return {
        isValid: true,
        normalized: validFreq,
        confidence: 100
      };
    }
  }

  // Check for numeric patterns (e.g., "2 times daily")
  if (/\d+\s*times?\s*(daily|per day|a day)/i.test(frequency)) {
    const num = frequency.match(/\d+/)[0];
    const times = ['Once', 'Twice', 'Three times', 'Four times'];
    const normalized = num <= 4 ? `${times[num - 1]} daily` : `${num} times daily`;
    return {
      isValid: true,
      normalized: normalized,
      confidence: 90
    };
  }

  return {
    isValid: false,
    normalized: frequency,
    confidence: 50
  };
}

/**
 * Comprehensive validation of extracted medicine data
 * @param {object} medicine - The extracted medicine object
 * @returns {object} - Validated and corrected medicine data with confidence scores
 */
export function validateMedicineData(medicine) {
  const nameValidation = correctMedicineName(medicine.name);
  const dosageValidation = validateDosage(medicine.dosage);
  const frequencyValidation = validateFrequency(medicine.frequency);

  // Calculate overall confidence
  const overallConfidence = Math.round(
    (nameValidation.confidence + dosageValidation.confidence + frequencyValidation.confidence) / 3
  );

  return {
    original: medicine,
    validated: {
      name: nameValidation.corrected,
      dosage: dosageValidation.normalized || medicine.dosage,
      frequency: frequencyValidation.normalized || medicine.frequency,
      instructions: medicine.instructions || 'Take as prescribed by doctor'
    },
    confidence: {
      name: nameValidation.confidence,
      dosage: dosageValidation.confidence,
      frequency: frequencyValidation.confidence,
      overall: overallConfidence
    },
    needsReview: overallConfidence < 80 || nameValidation.needsReview,
    corrections: {
      name: nameValidation.original !== nameValidation.corrected,
      dosage: !dosageValidation.isValid,
      frequency: !frequencyValidation.isValid
    }
  };
}
